import getAuthUser from "@/libs/auth/getAuthUser";
import prisma from "@/libs/db";
import { NextRequest } from "next/server";


export class AnalystService {
    static async GetBusiness(request: NextRequest) {
        const analyst = await getAuthUser(request)

        const getBusiness = await prisma.businessMember.findMany(
            {
                where: {
                    userId: analyst.userId
                },
                select: {
                    business: {
                        select: {
                            id: true,
                            name: true,
                            description: true,
                            industry: true,
                            createdAt: true,
                            updatedAt: true,
                            status: true,
                            owner: {
                                select: {
                                    id: true,
                                    username: true,
                                    email: true,
                                    pfp: true,
                                }
                            },
                            business: {
                                select: {
                                    id: true,
                                    role: true,
                                    user: {
                                        select: {
                                            id: true,
                                            username: true,
                                            email: true,
                                            pfp: true,
                                        }
                                    }
                                }
                            }
                        }
                    },
                    role:true
                }
            }
        )

        return getBusiness

    }

    static async getSingleBusiness(request: NextRequest, id: string) {
        const analyst = await getAuthUser(request)

        const getSingle = await prisma.businessMember.findFirst(
            {
                where: {
                    id,
                    userId: analyst.userId
                }
            }
        )

        return getSingle
    }
}
