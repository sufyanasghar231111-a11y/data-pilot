import { Role } from "@/app/generated/prisma/enums";
import getAuthUser from "@/libs/auth/getAuthUser";
import prisma from "@/libs/db";
import { AppError } from "@/utils/AppError";
import { NextRequest } from "next/server";

export class SingleBusinessDashBoardService {

    static async DashBoardStat(request: NextRequest, businessId: string) {
        const owner = await getAuthUser(request)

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



        const [totalMember, lastMonthMember, currentMonthMember, totalReport, lastMonthReport, currentMonthReport, totalDataSet, lastMonthDataSet, currentMonthDataSet, statusActive, statusInActive, statusSuspended, newThisMonthTeam, newThisMonthDataSet, newThisMonthReport] = await Promise.all([

            prisma.businessMember.count(
                {
                    where: {
                        businessId,
                        business: {
                            OwnerId: owner.userId
                        }
                    }
                }
            ),

            prisma.businessMember.count(
                {
                    where: {
                        businessId,
                        business: {
                            OwnerId: owner.userId
                        },
                        createdAt: {
                            gte: lastMonth,
                            lt: currentMonth
                        }
                    }
                }
            ),

            prisma.businessMember.count(
                {
                    where: {
                        businessId,
                        business: {
                            OwnerId: owner.userId
                        },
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
                        businessId: businessId,
                        generatedById: owner.userId
                    }
                }
            ),

            prisma.report.count(
                {
                    where: {
                        businessId,
                        generatedById: owner.userId,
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
                        generatedById: owner.userId,
                        createdAt: {
                            gte: currentMonth,
                            lt: nextMonth
                        }
                    }
                }
            ),

            prisma.dataset.count(
                {
                    where: {
                        userId: owner.userId,
                        businessId: businessId
                    }
                }
            ),

            prisma.dataset.count(
                {
                    where: {
                        userId: owner.userId,
                        businessId: businessId,
                        createdAt: {
                            gte: lastMonth,
                            lt: currentMonth
                        }
                    }
                }
            ),

            prisma.dataset.count(
                {
                    where: {
                        userId: owner.userId,
                        businessId: businessId,
                        createdAt: {
                            gte: currentMonth,
                            lt: nextMonth
                        }
                    }
                }
            ),

            prisma.business.count(
                {
                    where: {
                        id: businessId,
                        status: 'ACTIVE'
                    }
                }
            ),
            prisma.business.count(
                {
                    where: {
                        id: businessId,
                        status: 'INACTIVE'
                    }
                }
            ),
            prisma.business.count(
                {
                    where: {
                        id: businessId,
                        status: 'SUSPENDED'
                    }
                }
            ),

            prisma.businessMember.count(
                {
                    where: {
                        businessId,
                        createdAt: {
                            gte: currentMonth
                        }
                    }
                }
            ),

            prisma.dataset.count(
                {
                    where: {
                        businessId,
                        createdAt: {
                            gte: currentMonth
                        }
                    }
                }
            ),

            prisma.report.count(
                {
                    where: {
                        businessId,
                        createdAt: {
                            gte: currentMonth
                        }
                    }
                }
            )

        ])

        const memberPercentage = lastMonthMember === 0 ? currentMonthMember > 0 ? 100 : 0 : Math.round(((currentMonthMember - lastMonthMember) * 100) / lastMonthMember)
        const reportPercentage = lastMonthReport === 0 ? currentMonthReport > 0 ? 100 : 0 : Math.round(((currentMonthReport - lastMonthReport) * 100) / lastMonthReport)
        const datasetPercentage = lastMonthDataSet === 0 ? currentMonthDataSet > 0 ? 100 : 0 : Math.round(((currentMonthDataSet - lastMonthDataSet) * 100) / lastMonthDataSet)

        return [totalMember, memberPercentage, totalReport, reportPercentage, totalDataSet, datasetPercentage, statusActive, statusInActive, statusSuspended, newThisMonthTeam, newThisMonthDataSet, newThisMonthReport]
    }

    static async RecentActivity(request: NextRequest, businessId: string) {


        const owner = await getAuthUser(request)

        const findBusiness = await prisma.business.findFirst(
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

        if (!findBusiness) {
            throw new AppError('Business is not found', 500)
        }

        const { searchParams } = new URL(request.url)

        const limit = 8

        const recentPage = Number(searchParams.get('recent-page')) || 1
        const detailPage = Number(searchParams.get('detail-page')) || 1
        const recentSkip = (recentPage - 1) * limit
        const detailSkip = Number(detailPage - 1) * limit
        const reportUser = searchParams.get('report-status')
        const role = searchParams.get('user-role')

        const [dataset, report, businessMember, recentReport] = await Promise.all([
            prisma.dataset.findMany(
                {
                    where: {
                        businessId,
                        ...(role && ({
                            user: {
                                role: role as Role
                            }
                        }))
                    },
                    select: {
                        fileName: true,
                        status: true,
                        createdAt: true,
                        completedAt: true,
                        id: true
                    },
                    take: limit,
                    skip: detailSkip
                }
            ),
            prisma.report.findMany(
                {
                    where: {
                        businessId,
                        ...(role && ({
                            reportOwner: {
                                role: role as Role
                            }
                        }))
                    },
                    select: {
                        reportName: true,
                        reportType: true,
                        status: true,
                        createdAt: true,
                        downloadAt: true,
                        id: true,

                    },
                    take: limit,
                    skip: detailSkip,
                    orderBy:{
                        createdAt:'desc'
                    }
                }
            ),
            prisma.businessMember.findMany(
                {
                    where: {
                        businessId,
                        ...(role && ({
                            user: {
                                role: role as Role
                            }
                        }))
                    },
                    select: {
                        createdAt: true,
                        user: {
                            select: {
                                username: true,
                                id: true
                            }
                        }
                    },
                    take: limit,
                    skip: detailSkip
                }
            ),
            prisma.report.findMany(
                {
                    where: {
                        businessId,
                        ...(reportUser && ({
                            reportOwner: {
                                role: reportUser as Role
                            }
                        }))
                    },
                    select: {
                        reportName: true,
                        status: true,
                        format: true,
                        createdAt: true,
                        id: true,

                    },
                    skip: recentSkip,
                    take: limit,
                    orderBy: {
                        createdAt: 'desc'
                    }
                }
            )

        ])

        const recentActivity = [
            ...(dataset.flatMap((elem) => [
                ...(elem.status === 'PENDING' ? [
                    {
                        types: 'pending',
                        date: elem.createdAt,
                        status: elem.status,
                        name: elem.fileName,
                        id: elem.id
                    }
                ] : []),
                ...(elem.status === 'PROCESSING' ? [{
                    types: 'process',
                    date: elem.createdAt,
                    status: elem.status,
                    name: elem.fileName,
                    id: elem.id
                }] : []),
                ...(elem.status === 'FAILED' ? [{
                    types: 'failed',
                    date: elem.createdAt,
                    status: elem.status,
                    name: elem.fileName,
                    id: elem.id
                }] : []),
                ...(elem.status === 'COMPLETED' && elem.completedAt ? [{
                    types: 'complete',
                    date: elem.completedAt,
                    status: elem.status,
                    name: elem.fileName,
                    id: elem.id
                }] : []),
            ])),

            ...(report.flatMap((elem) => [

                ...(elem.reportType === 'TEAM' ? [{
                    types: 'team',
                    date: elem.createdAt,
                    status: elem.reportType,
                    name: elem.reportName,
                    id: elem.id
                }] : []),
                ...(elem.reportType === 'REVENUE' ? [{
                    types: 'revenue',
                    date: elem.createdAt,
                    status: elem.reportType,
                    name: elem.reportName,
                    id: elem.id
                }] : []),

            ])),

            ...(businessMember.map((elem) => ({
                types: 'businessMember',
                date: elem.createdAt,
                name: elem.user.username,
                id: elem.user.id
            })))
        ].sort((a, b) => b.date!.getTime() - a.date!.getTime())

        return [recentActivity, recentReport]

    }

}