import { Role } from "@/app/generated/prisma/enums";
import getAuthUser from "@/libs/auth/getAuthUser";
import prisma from "@/libs/db";
import { AppError } from "@/utils/AppError";
import { NextRequest } from "next/server";

export class TeamService {

    static async getTeamMember(request: NextRequest, businessId: string) {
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

        const { searchParams } = new URL(request.url)
        const page = Number(searchParams.get('page')) || 1
        const limit = 8
        const skip = (page - 1) * limit
        const role = searchParams.get('role')

        const [getMember, pendingRequest, lastMonthInvitation, CurrentMonthInvitation] = await Promise.all([
            prisma.businessMember.findMany(
                {
                    where: {
                        businessId,
                        business: {
                            OwnerId: owner.userId
                        },
                        ...(role && ({
                            user: {
                                role: role as Role
                            }
                        }))
                    },
                    select: {
                        user: {
                            select: {
                                id: true,
                                email: true,
                                username: true,
                                pfp: true,
                                createdAt: true,
                                role: true,
                                timeZone: true,
                                dateFormat: true
                            }
                        },
                        businessId: true
                    },
                    skip,
                    take: limit,
                    orderBy: {
                        createdAt: 'desc'
                    }
                }
            ),
            prisma.invitation.count(
                {
                    where: {
                        businessId,
                        status: 'PENDING',
                    }
                }
            ),
            prisma.invitation.count(
                {
                    where: {
                        businessId,
                        status: 'PENDING',
                        createdAt: {
                            gte: lastMonth,
                            lt: currentMonth
                        }
                    }
                }
            ),
            prisma.invitation.count(
                {
                    where: {
                        businessId,
                        status: 'PENDING',
                        createdAt: {
                            gte: currentMonth,
                            lt: nextMonth
                        }
                    }
                }
            )
        ])

        const invitationPercentage = lastMonthInvitation === 0 ? CurrentMonthInvitation > 0 ? 100 : 0 : Math.round(((CurrentMonthInvitation - lastMonthInvitation) * 100) / lastMonthInvitation)

        return [getMember, pendingRequest, invitationPercentage]
    }

    static async deleteTeamMember(request: NextRequest, businessId: string, id: string) {
        const owner = await getAuthUser(request)

        const [findUser, findMember] = await Promise.all([
            prisma.user.findUnique(
                {
                    where: {
                        id: owner.userId
                    }
                }
            ),
            prisma.businessMember.findFirst(
                {
                    where: {
                        userId: id,
                        businessId
                    }
                }
            )

        ])

        if (!findUser) {
            throw new AppError('user is not found', 404)
        }

        if (!findMember) {
            throw new AppError('user is not business member', 400)
        }

        const removeUser = await prisma.businessMember.delete(
            {
                where: {
                    id: findMember.id
                }
            }
        )

        await prisma.searchEmbedding.deleteMany(
            {
                where: {
                    businessMemberId: findMember.id
                }
            }
        )

        return removeUser
    }

}