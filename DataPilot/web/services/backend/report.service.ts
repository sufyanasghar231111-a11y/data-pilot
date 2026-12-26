import { FormatType, ReportType } from "@/app/generated/prisma/enums";
import getAuthUser from "@/libs/auth/getAuthUser";
import prisma from "@/libs/db";
import { AppError } from "@/utils/AppError";
import { NextRequest } from "next/server";
import { reportCreation, reportQueue } from "@/libs/report.queue";


export class ReportService {
    static async getReport(request: NextRequest, businessId: string) {
        const owner = await getAuthUser(request)

        const { searchParams } = new URL(request.url)

        const findbusiness = await prisma.business.findFirst(
            {
                where: {
                    id: businessId,
                    OR: [
                        {
                            OwnerId: owner.userId
                        },
                        {
                            business: {
                                some: {
                                    userId: owner.userId
                                }
                            }
                        }
                    ],

                }
            }
        )

        if (!findbusiness) {
            throw new AppError("Business is not found", 404)
        }

        const now = new Date()

        const lastMonth = new Date(
            now.getFullYear(),
            now.getMonth() - 1,
            1
        )

        const currentMonth = new Date(
            now.getFullYear(),
            now.getMonth(),
            1
        )

        const nextMonth = new Date(
            now.getFullYear(),
            now.getMonth() + 1,
            1
        )

        const page = Number(searchParams.get('page')) || 1

        const limit = 7
        const skip = (page - 1) * limit
        const reportType = searchParams.get('reportType')
        const reportFormat = searchParams.get('reportFormat')


        const [getReport, totalReport, totalDownLoad, totalComplete, totalFailed, totalLastMonth, totalCurrentMonth, totalLastMonthComplete, totalCurrentMonthComlete, totalLastMonthFailed, totalCurrentMonthFailed, totalLastMonthDownload, totalCurrentMonthDownload] = await Promise.all([
            prisma.report.findMany(
                {
                    where: {
                        businessId,
                        ...(reportType ? {
                            reportType: reportType as ReportType
                        } : {}),
                        ...(reportFormat ? {
                            format: reportFormat as FormatType
                        } : {}),
                    },
                    include: {
                        reportOwner: {
                            select: {
                                id: true,
                                username: true,
                                email: true,
                                pfp: true,
                                role: true
                            }
                        },
                        reportBusiness: {
                            select: {
                                name: true,
                                description: true,
                                industry: true,
                                id: true
                            }
                        },
                        reportDownload: {
                            where: {
                                userId: owner.userId
                            }
                        }
                    },
                    orderBy: {
                        createdAt: 'desc'
                    },
                    skip,
                    take: limit
                }
            ),

            prisma.report.count(
                {
                    where: {
                        businessId
                    }
                }
            ),

            prisma.reportDownload.count(
                {
                    where: {
                        userId: owner.userId,
                        businessId
                    }
                }
            ),

            prisma.report.count(
                {
                    where: {
                        businessId,
                        status: 'COMPLETED'
                    }
                }
            ),

            prisma.report.count(
                {
                    where: {
                        businessId,
                        status: "FAILED"
                    }
                }
            ),

            prisma.report.count(
                {
                    where: {
                        businessId,
                        createdAt: {
                            gte: lastMonth,
                            lt: currentMonth
                        }
                    }
                }
            ),

            prisma.report.count(
                {
                    where: {
                        businessId,
                        createdAt: {
                            gte: currentMonth,
                            lt: nextMonth
                        }
                    }
                }
            ),
            prisma.report.count(
                {
                    where: {
                        businessId,
                        createdAt: {
                            gte: lastMonth,
                            lt: currentMonth
                        },
                        status: 'COMPLETED'
                    }
                }
            ),

            prisma.report.count(
                {
                    where: {
                        businessId,
                        createdAt: {
                            gte: currentMonth,
                            lt: nextMonth
                        },
                        status: 'COMPLETED'
                    }
                }
            ),
            prisma.report.count(
                {
                    where: {
                        businessId,
                        createdAt: {
                            gte: lastMonth,
                            lt: currentMonth
                        },
                        status: 'FAILED'
                    }
                }
            ),

            prisma.report.count(
                {
                    where: {
                        businessId,
                        createdAt: {
                            gte: currentMonth,
                            lt: nextMonth
                        },
                        status: 'FAILED'
                    }
                }
            ),

            prisma.reportDownload.count(
                {
                    where: {
                        userId: owner.userId,
                        createdAt: {
                            gte: lastMonth,
                            lt: currentMonth
                        },
                    }
                }
            ),
            prisma.reportDownload.count(
                {
                    where: {
                        userId: owner.userId,
                        createdAt: {
                            gte: currentMonth,
                            lt: nextMonth
                        },
                    }
                }
            ),

        ])

        const totalPercentage = totalLastMonth === 0 ? totalCurrentMonth > 0 ? 100 : 0 : Math.round(((totalCurrentMonth - totalLastMonth) * 100) / totalLastMonth)
        const totalCompletePercentage = totalLastMonthComplete === 0 ? totalCurrentMonthComlete > 0 ? 100 : 0 : Math.round(((totalCurrentMonthComlete - totalLastMonthComplete) * 100) / totalLastMonthComplete)
        const totalFailedReportPercentage = totalLastMonthFailed === 0 ? totalCurrentMonthFailed > 0 ? 100 : 0 : Math.round(((totalCurrentMonthFailed - totalLastMonthFailed) * 100) / totalLastMonthFailed)
        const totalDownloadPercentage = totalLastMonthDownload === 0 ? totalCurrentMonthDownload > 0 ? 100 : 0 : Math.round(((totalCurrentMonthDownload - totalLastMonthDownload) * 100) / totalLastMonthDownload)

        const hasMore = page * limit < totalReport

        return [getReport, totalReport, totalDownLoad, totalComplete, totalFailed, totalPercentage, totalCompletePercentage, totalDownloadPercentage, totalFailedReportPercentage, hasMore]

    }

    static async generateReport(request: NextRequest, businessId: string, reportName: string, reportType: string, format: string) {
        const owner = await getAuthUser(request)

        const findbusiness = await prisma.business.findFirst(
            {
                where: {
                    id: businessId,
                    OR: [
                        {
                            OwnerId: owner.userId
                        },
                        {
                            business: {
                                some: {
                                    userId: owner.userId
                                }
                            }
                        }
                    ]
                }
            }
        )

        if (!findbusiness) {
            throw new AppError('Business is not found', 404)
        }

        const { searchParams } = new URL(request.url)
        const startDate = searchParams.get('startDate')
        const endDate = searchParams.get('endDate')

        const processReport = await prisma.report.create(
            {
                data: {
                    businessId,
                    generatedById: owner.userId,
                    reportName,
                    reportType: reportType as ReportType,
                    format: format as FormatType,
                    status: 'GENERATING'
                },
                include: {
                    reportOwner: {
                        select: {
                            id: true,
                            username: true,
                            email: true,
                            pfp: true,
                            role: true
                        }
                    },
                    reportBusiness: {
                        select: {
                            name: true,
                            description: true,
                            industry: true,
                            id: true
                        }
                    },
                    reportDownload: {
                        where: {
                            userId: owner.userId
                        }
                    }
                },
            }
        )

        await reportQueue.add('report-generation', {
            businessId,
            reportId: processReport.id,
            startDate,
            endDate
        })

        if (processReport) {
            const content = `
            ReportName: ${processReport.reportName}
            ReportType: ${processReport.reportType}
            `

            await reportCreation.add('report-creation', {
                content,
                reportId: processReport.id
            })
        }

        return processReport

    }

    static async reportStatus(request: NextRequest, reportId: string) {
        const owner = await getAuthUser(request)

        const findReport = await prisma.report.findFirst(
            {
                where: {
                    id: reportId,
                    generatedById: owner.userId
                },
                select: {
                    id: true,
                    status: true,
                    fileUrl: true,
                    reportSize: true
                }
            }
        )

        return findReport
    }

    static async downLoadReport(request: NextRequest, reportId: string) {
        const ownerId = await getAuthUser(request)

        const findReport = await prisma.report.findFirst(
            {
                where: {
                    id: reportId,
                    reportBusiness: {
                        OR: [
                            {
                                OwnerId: ownerId.userId
                            },
                            {
                                business: {
                                    some: {
                                        userId: ownerId.userId
                                    }
                                }
                            }
                        ]
                    },
                    status: 'COMPLETED'
                }
            }
        )

        if (!findReport) {
            throw new Error('Business is not found')
        }


        const download = await prisma.reportDownload.create(
            {
                data: {
                    reportId,
                    userId: ownerId.userId,
                    businessId: findReport.businessId!
                },
                select: {
                    report: {
                        select: {
                            fileUrl: true,
                            format: true,
                            reportName: true
                        }
                    }
                }
            }
        )

        return download

    }

    static async deleteReport(request: NextRequest, reportId: string) {
        const owner = await getAuthUser(request)

        const findReport = await prisma.report.findFirst(
            {
                where: {
                    id: reportId,
                    reportBusiness: {
                        OR: [
                            {
                                OwnerId: owner.userId
                            },
                            {
                                business: {
                                    some: {
                                        userId: owner.userId
                                    }
                                }
                            }
                        ]
                    }
                }
            }
        )

        if (!findReport) {
            throw new AppError('Report is not found', 404)
        }

        const deleteReport = await prisma.report.delete(
            {
                where: {
                    id: reportId
                }
            }
        )

        await prisma.searchEmbedding.deleteMany({
            where: {
                reportId
            }
        })

        return deleteReport

    }

    static async reportView(request: NextRequest, reportId: string) {
        const owner = await getAuthUser(request)

        const findReport = await prisma.report.findFirst(
            {
                where: {
                    id: reportId,
                    reportBusiness: {
                        OR: [
                            {
                                OwnerId: owner.userId
                            },
                            {
                                business: {
                                    some: {
                                        userId: owner.userId
                                    }
                                }
                            }
                        ]
                    }
                },
                select: {
                    id: true,
                    fileUrl: true,
                    reportType: true,
                    format: true,
                    reportName: true
                }
            }
        )

        if (!findReport) {
            throw new AppError('Report is not found', 404)
        }


        return findReport

    }

}