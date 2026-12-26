import getAuthUser from "@/libs/auth/getAuthUser";
import prisma from "@/libs/db";
import { embeddingModel } from "@/libs/embedding.model";
import { businessQueue } from "@/libs/queue/business.queue";
import { AppError } from "@/utils/AppError";
import { NextRequest } from "next/server";
import { randomUUID } from "node:crypto";

export class BusinessService {

    static async businessCreate(request: NextRequest, name: string, description: string, industry: string) {
        const owner = await getAuthUser(request)

        const find = await prisma.user.findUnique(
            {
                where: {
                    id: owner.userId
                }
            }
        )

        if (!find) {
            throw new AppError('User not found', 404)
        }

        const createBusiness = await prisma.business.create(
            {
                data: {
                    name,
                    description,
                    industry,
                    OwnerId: owner.userId
                },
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
            }
        )

        if (createBusiness) {
            const content =
                `Name: ${createBusiness.name}
                Industry: ${createBusiness.industry}
                Description: ${createBusiness.description}`

            await businessQueue.add('business-creation', {
                content,
                businessId: createBusiness.id
            })
        }

        return createBusiness

    }

    static async getBusinessGet(request: NextRequest) {
        const owner = await getAuthUser(request)

        const getBusiness = await prisma.business.findMany(
            {
                where: {
                    OwnerId: owner.userId
                },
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
                },
                orderBy: {
                    createdAt: 'desc'
                }
            }
        )

        return getBusiness
    }

    static async getSingleBusiness(request: NextRequest, businessId: string) {
        const owner = await getAuthUser(request)

        const find = await prisma.user.findFirst(
            {
                where: {
                    id: owner.userId
                }
            }
        )

        const findBusiness = await prisma.business.findFirst(
            {
                where: {
                    id: businessId,
                    OwnerId: owner.userId
                }
            }
        )

        if (!findBusiness) {
            throw new AppError('business is not found', 404)
        }

        if (!find) {
            throw new AppError('user is not found', 404)
        }

        const singleBusiness = await prisma.business.findFirst(
            {
                where: {
                    id: businessId,
                    OwnerId: owner.userId
                },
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
            }
        )

        return singleBusiness

    }

    static async AllBusinessDetail(request: NextRequest) {
        const owner = await getAuthUser(request)

        const now = new Date()
        const newThisMonth = new Date(
            now.getFullYear(),
            now.getMonth(),
            1
        )


        const [totalBusiness, activeBusiness, inactiveBusiness, suspendedBusiness, totalAnalyst, newTotal, newActive, newInActive, newSuspended, newAnalyst] = await Promise.all([
            prisma.business.count(
                {
                    where: {
                        OwnerId: owner.userId
                    }
                }
            ),

            prisma.business.count(
                {
                    where: {
                        OwnerId: owner.userId,
                        status: 'ACTIVE'
                    }
                }
            ),

            prisma.business.count(
                {
                    where: {
                        OwnerId: owner.userId,
                        status: 'INACTIVE'
                    }
                }
            ),

            prisma.business.count(
                {
                    where: {
                        OwnerId: owner.userId,
                        status: 'SUSPENDED'
                    }
                }
            ),

            prisma.businessMember.count(
                {
                    where: {
                        role: 'ANALYST',
                        business: {
                            OwnerId: owner.userId
                        }
                    }
                }
            ),

            prisma.business.count(
                {
                    where: {
                        OwnerId: owner.userId,
                        createdAt: {
                            gte: newThisMonth
                        }
                    }
                }
            ),

            prisma.business.count(
                {
                    where: {
                        OwnerId: owner.userId,
                        createdAt: {
                            gte: newThisMonth
                        },
                        status: 'ACTIVE'
                    }
                }
            ),

            prisma.business.count(
                {
                    where: {
                        OwnerId: owner.userId,
                        createdAt: {
                            gte: newThisMonth
                        },
                        status: 'INACTIVE'
                    }
                }
            ),

            prisma.business.count(
                {
                    where: {
                        OwnerId: owner.userId,
                        createdAt: {
                            gte: newThisMonth
                        },
                        status: 'SUSPENDED'
                    }
                }
            ),

            prisma.businessMember.count(
                {
                    where: {
                        role: 'ANALYST',
                        createdAt: {
                            gte: newThisMonth
                        },
                        business: {
                            OwnerId: owner.userId
                        }
                    }
                }
            )


        ])


        return [totalBusiness, activeBusiness, inactiveBusiness, suspendedBusiness, totalAnalyst, newTotal, newActive, newInActive, newSuspended, newAnalyst]
    }

    static async updateBusiness(request: NextRequest, id: string, name?: string, description?: string, industry?: string) {
        const owner = await getAuthUser(request)

        const updateBusiness = await prisma.business.update(
            {
                where: {
                    id: id,
                    OwnerId: owner.userId
                },
                data: {
                    ...(name !== undefined && { name }),
                    ...(description !== undefined && { description }),
                    ...(industry !== undefined && { industry }),
                }
            }
        )

        if (updateBusiness) {
            const content = `
            Name: ${updateBusiness.name}
            Industry: ${updateBusiness.industry}
            Description: ${updateBusiness.description}
            `

            const embedding = await embeddingModel(content)

            await prisma.$executeRaw`
            INSERT INTO "SearchEmbedding" (
            "id",
            "businessId",
            "content",
            "embedding",
            "embeddingModel",
            "createdAt",
            "updatedAt"
            )
            VALUES(
            ${randomUUID()},
            ${updateBusiness.id},
            ${content},
            ${JSON.stringify(embedding)}::vector(768),
            ${"gemini-embedding-2"},
            NOW(), NOW()
            )

            ON CONFLICT ("businessId")
            DO UPDATE SET
            "content" = EXCLUDED."content",
            "embedding" = EXCLUDED."embedding",
            "embeddingModel" = EXCLUDED."embeddingModel",
            "updatedAt" = NOW()
            `
        }

        return updateBusiness

    }

}