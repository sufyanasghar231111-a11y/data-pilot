import 'dotenv/config'


import prisma from '@/libs/db'
import redis from '@/libs/redis'
import { ReportGenerateService } from '@/services/SupabaseService/reportService'
import { AppError } from '@/utils/AppError'
import { CSVGenerate } from '@/utils/CSV'
import { PdfGenerate } from '@/utils/Pdf'
import { Worker } from 'bullmq'
import { RevenueReports, TeamReportData } from '@/types/reportType'
import { randomUUID } from 'crypto'
import { embeddingModel } from '@/libs/embedding.model'

interface ReportJobData {
    businessId: string,
    reportId: string,
    startDate: string,
    endDate: string
}

interface ReportCreation {
    content: string,
    reportId: string
}

export const reportWorker = new Worker<ReportJobData>('report-generation',
    async (job) => {
        const { businessId, reportId, startDate, endDate } = job.data

        console.log(job.data)

        try {

            const findReport = await prisma.report.findFirst(
                {
                    where: {
                        id: reportId,
                        businessId
                    }
                }
            )

            if (!findReport) {
                throw new Error('Report is not found')
            }

            let teamReport: TeamReportData | null = null
            let revenueReport: RevenueReports | null = null

            if (findReport?.reportType === 'TEAM') {
                const [business, user, totalUser, invitation] = await Promise.all([
                    prisma.business.findFirst(
                        {
                            where: {
                                id: businessId,
                            },
                            select: {
                                name: true,
                                description: true,
                                status: true,

                            }
                        }
                    ),
                    prisma.businessMember.findMany(
                        {
                            where: {
                                businessId,
                                ...(startDate || endDate ? {
                                    ...(startDate ? {
                                        createdAt: {
                                            gte: new Date(startDate),
                                            ...(endDate ? {
                                                lt: new Date(
                                                    new Date(endDate).getTime() + 24 * 60 * 60 * 1000
                                                )
                                            } : {})
                                        }
                                    } : {}),

                                } : {})
                            },
                            select: {
                                user: {
                                    select: {
                                        username: true,
                                        email: true,
                                        role: true
                                    }
                                },
                            }
                        }
                    ),
                    prisma.businessMember.count(
                        {
                            where: {
                                businessId,
                                ...(startDate || endDate ? {
                                    createdAt: {
                                        gte: new Date(startDate),
                                        ...(endDate ? {
                                            lt: new Date(
                                                new Date(endDate).getTime() + 24 * 60 * 60 * 1000
                                            )
                                        } : {})
                                    }
                                } : {})
                            }
                        }
                    ),
                    prisma.invitation.count(
                        {
                            where: {
                                businessId,
                                status: 'PENDING',
                                ...(startDate || endDate ? {
                                    ...(startDate ? {
                                        createdAt: {
                                            gte: new Date(startDate),
                                            ...(endDate ? {
                                                lt: new Date(
                                                    new Date(endDate).getTime() + 24 * 60 * 60 * 1000
                                                )
                                            } : {})
                                        }
                                    } : {}),

                                } : {})
                            }
                        }
                    )
                ])

                teamReport = {
                    business,
                    user,
                    totalUser,
                    invitation
                }

            }

            if (findReport?.reportType === 'REVENUE') {
                revenueReport = await prisma.processedData.findMany(
                    {
                        where: {
                            businessId,
                            ...(startDate || endDate ? {
                                ...(startDate ? {
                                    createdAt: {
                                        gte: new Date(startDate),
                                        ...(endDate ? {
                                            lt: new Date(
                                                new Date(endDate).getTime() + 24 * 60 * 60 * 1000
                                            )
                                        } : {})
                                    }
                                } : {}),

                            } : {})
                        },
                        select: {
                            revenue: true,
                        }
                    }
                )
            }


            const buffer = findReport?.format === 'PDF' ? await PdfGenerate(teamReport, revenueReport, findReport.reportType, startDate, endDate) :
                Buffer.from(CSVGenerate(teamReport, revenueReport, findReport.reportType))

            const contentType = findReport?.format === 'PDF' ? 'application/pdf' : 'text/csv'

            const extension = findReport?.format === 'PDF' ? 'pdf' : 'csv'

            const filePath = await ReportGenerateService(buffer, contentType, extension, businessId)

            const createReport = await prisma.report.update(
                {
                    where: {
                        id: findReport?.id
                    },
                    data: {
                        fileUrl: filePath,
                        reportSize: buffer.length,
                        status: 'COMPLETED'
                    }
                }
            )

            return createReport

        }
        catch (err) {
            console.log(err);

            await prisma.report.update(
                {
                    where: {
                        id: reportId
                    },
                    data: {
                        status: 'FAILED'
                    }
                }
            )

            throw new AppError('Failed to generate report', 500)
        }
    },
    {
        connection: redis
    }
)

export const reportCreationWorker = new Worker<ReportCreation>('report-creation',
    async (job) => {

        const { content, reportId } = job.data
        console.log(job.data)

        try {

            const embedding = await embeddingModel(content)

            await prisma.$executeRaw`
             INSERT INTO "SearchEmbedding" (
                        "id",
                        "reportId",
                        "content",
                        "embedding",
                        "embeddingModel",
                        "createdAt",
                        "updatedAt"
                        )
                        VALUES(
                        ${randomUUID()},
                        ${reportId},
                        ${content},
                        ${JSON.stringify(embedding)}::vector(768),
                        ${"gemini-embedding-2"},
                        NOW(), NOW()
                        )
            `
        }
        catch (err) {
            throw new Error('Failed to create Embedding')
        }

    },
    {
        connection:redis
    }
)