import getAuthUser from "@/libs/auth/getAuthUser";
import prisma from "@/libs/db";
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


        const [totalMember, lastMonthMember, currentMonthMember, totalReport, lastMonthReport, currentMonthReport, totalDataSet, lastMonthDataSet, currentMonthDataSet] = await Promise.all([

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
                        ownerId: owner.userId
                    }
                }
            ),

            prisma.report.count(
                {
                    where: {
                        businessId,
                        ownerId: owner.userId,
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
                        ownerId: owner.userId,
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

        ])

        const memberPercentage = lastMonthMember === 0 ? currentMonthMember > 0 ? 100 : 0 : Math.round(((currentMonthMember - lastMonthMember) * 100) / lastMonthMember)
        const reportPercentage = lastMonthReport === 0 ? currentMonthReport > 0 ? 100 : 0 : Math.round(((currentMonthReport - lastMonthReport) * 100) / lastMonthReport)
        const datasetPercentage = lastMonthDataSet === 0 ? currentMonthDataSet > 0 ? 100 : 0 : Math.round(((currentMonthDataSet - lastMonthDataSet) * 100) / lastMonthDataSet)

        return [totalMember, memberPercentage, totalReport, reportPercentage,totalDataSet, datasetPercentage]
    }
}