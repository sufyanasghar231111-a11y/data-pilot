import { DatasetStatus } from "@/app/generated/prisma/enums";
import getAuthUser from "@/libs/auth/getAuthUser";
import prisma from "@/libs/db";
import { AppError } from "@/utils/AppError";
import { NextRequest } from "next/server";

export async function CheckBusiness(businessId: string, userId: string) {
    const findBusiness = await prisma.business.findFirst(
        {
            where: {
                id: businessId,
                OR: [
                    {
                        OwnerId: userId
                    },
                    {
                        business: {
                            some: {
                                userId: userId
                            }
                        }
                    }
                ]
            },
            select: {
                id: true
            }
        }
    )

    if (!findBusiness) {
        throw new AppError('Business is not found', 404)
    }
}

export class DataSetService {
    static async getDataSet(request: NextRequest, businessId: string) {

        const owner = await getAuthUser(request)

        await CheckBusiness(businessId, owner.userId)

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

        const { searchParams } = new URL(request.url)
        const page = Number(searchParams.get('page')) || 1
        const status = searchParams.get('status')
        const startDate = searchParams.get('startDate')
        const endDate = searchParams.get('endDate')

        const limit = 8
        const skip = (page - 1) * limit


        const [getDataSet, totalDataSet, completeDataSet, processDataSet, failedDataSet, lastMonthTotal, currentMonthTotal, lastMonthComplete, currentMonthComplete, lastMonthProcess, currentMonthProcess, lastMonthFailed, currentMonthFailed,] = await Promise.all([

            prisma.dataset.findMany({
                where: {
                    businessId,
                    ...(status && status !== 'All' ? {
                        status: status as DatasetStatus
                    } : {}),
                    ...(startDate || endDate ? {
                        createdAt: {
                            ...(startDate ? {
                                gte: new Date(startDate)
                            } : {}),
                            ...(endDate ? {
                                lt: new Date(
                                    new Date(endDate).getTime() + 24 * 60 * 60 * 1000
                                )
                            } : {})
                        }
                    } : {})
                },
                include: {
                    business: {
                        select: {
                            id: true,
                            name: true,
                            industry: true,
                        }
                    },
                    user: {
                        select: {
                            id: true,
                            email: true,
                            username: true,
                            pfp: true,
                            role: true
                        }
                    }
                },
                skip,
                take: limit
            }),

            prisma.dataset.count({
                where: {
                    businessId
                }
            }),

            prisma.dataset.count({
                where: {
                    status: 'COMPLETED',
                    businessId
                }
            }),

            prisma.dataset.count({
                where: {
                    status: 'PROCESSING',
                    businessId
                }
            }),

            prisma.dataset.count({
                where: {
                    status: 'FAILED',
                    businessId
                }
            }),

            prisma.dataset.count(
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
            prisma.dataset.count(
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

            prisma.dataset.count(
                {
                    where: {
                        businessId,
                        status: 'COMPLETED',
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
                        businessId,
                        status: 'COMPLETED',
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
                        businessId,
                        status: 'PROCESSING',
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
                        businessId,
                        status: 'PROCESSING',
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
                        businessId,
                        status: 'FAILED',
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
                        businessId,
                        status: 'FAILED',
                        createdAt: {
                            gte: currentMonth,
                            lt: nextMonth
                        }
                    }
                }
            ),

        ])

        const percentageOfTotal = lastMonthTotal === 0 ? currentMonthTotal > 0 ? 100 : 0 : Math.round(((currentMonthTotal - lastMonthTotal) * 100) / lastMonthTotal)
        const percentageOfComplete = lastMonthComplete === 0 ? currentMonthComplete > 0 ? 100 : 0 : Math.round(((currentMonthComplete - lastMonthComplete) * 100) / lastMonthComplete)
        const percentageOfProcess = lastMonthProcess === 0 ? currentMonthProcess > 0 ? 100 : 0 : Math.round(((currentMonthProcess - lastMonthProcess) * 100) / lastMonthProcess)
        const percentageOfFailed = lastMonthFailed === 0 ? currentMonthFailed > 0 ? 100 : 0 : Math.round(((currentMonthFailed - lastMonthFailed) * 100) / lastMonthFailed)

        const hasMore = page * limit < totalDataSet

        return [getDataSet, totalDataSet, completeDataSet, processDataSet, failedDataSet, percentageOfTotal, percentageOfComplete, percentageOfProcess, percentageOfFailed, hasMore]
    }
}