import getAuthUser from "@/libs/auth/getAuthUser";
import prisma from "@/libs/db";
import { NextRequest } from "next/server";

export class AnalyticsService {

    static async analyticSerivce(request: NextRequest) {
        const owner = await getAuthUser(request)

        const now = new Date()

        const currentMonth = new Date(
            now.getFullYear(),
            now.getMonth(),
            1
        )

        const lastMonth = new Date(
            now.getFullYear(),
            now.getMonth() - 1,
            1
        )

        const nextMonth = new Date(
            now.getFullYear(),
            now.getMonth() + 1,
            1
        )

        const [totalReport, lastMonthReport, currentMonthReport, lastMonthUser, currentMonthUser, lastMonthBusiness, currentMonthBusiness] = await Promise.all([

            prisma.report.count({
                where: {
                    generatedById: owner.userId
                }
            }),

            prisma.report.count(
                {
                    where: {
                        generatedById: owner.userId,
                        createdAt: {
                            gte: lastMonth,
                            lt: currentMonth
                        }
                    }
                }
            ),

            prisma.report.count({
                where: {
                    generatedById: owner.userId,
                    createdAt: {
                        gte: currentMonth,
                        lt: nextMonth
                    }
                }
            }),

            prisma.businessMember.count(
                {
                    where: {
                        role: 'ANALYST',
                        business: {
                            generatedById: owner.userId
                        },
                        createdAt: {
                            gt: lastMonth,
                            lt: currentMonth
                        }
                    }
                }
            ),

            prisma.businessMember.count(
                {
                    where: {
                        role: 'ANALYST',
                        business: {
                            generatedById: owner.userId
                        },
                        createdAt: {
                            gt: currentMonth,
                            lt: nextMonth
                        }
                    }
                }
            ),

            prisma.business.count(
                {
                    where: {
                        generatedById: owner.userId,
                        createdAt: {
                            gt: lastMonth,
                            lt: currentMonth
                        }
                    }
                }
            ),

            prisma.business.count(
                {
                    where: {
                        generatedById: owner.userId,
                        createdAt: {
                            gt: currentMonth,
                            lt: nextMonth
                        }
                    }
                }
            ),

        ])

        const totalReportPercentage = lastMonthReport === 0 ? currentMonthReport > 0 ? 100 : 0 : Math.round(((currentMonthReport - lastMonthReport) * 100) / lastMonthReport)
        const compareAnalyst = lastMonthUser === 0 ? currentMonthUser > 0 ? 100 : 0 : Math.round(((currentMonthUser - lastMonthUser) * 100) / lastMonthUser)
        const compareBusiness = lastMonthBusiness === 0 ? currentMonthBusiness > 0 ? 100 : 0 : Math.round(((currentMonthBusiness - lastMonthBusiness) * 100) / lastMonthBusiness)

        return [totalReport, totalReportPercentage, compareAnalyst, compareBusiness]
    }
}