import getAuthUser from "@/libs/auth/getAuthUser";
import prisma from "@/libs/db";
import { AppError } from "@/utils/AppError";
import { NextRequest } from "next/server";
import crypto, { randomUUID } from 'crypto'
import { Resend } from "resend";
import bcrypt from "bcryptjs";
import { embeddingModel } from "@/libs/embedding.model";

export const resend = new Resend(process.env.RESEND_API_KEY)

export class OwnerService {

    static async AddAnalyst(request: NextRequest, id: string, email: string) {

        const owner = await getAuthUser(request)

        const business = await prisma.business.findFirst(
            {
                where: {
                    id: id,
                    OwnerId: owner.userId
                }
            }
        )

        const existUser = await prisma.user.findUnique(
            {
                where: {
                    email
                }
            }
        )

        if (!business) {
            throw new AppError('Business is not found', 400)
        }

        const token = crypto.randomBytes(32).toString('hex')
        const tokenHash = crypto.createHash('sha256').update(token).digest('hex')

        const invitationData = {
            email,
            businessId: id,
            role: "ANALYST" as const,
            expireAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
            tokenHash,
        };

        if (existUser) {

            await prisma.$transaction(async (tx) => {

                const createInvitation = await tx.invitation.create({
                    data: invitationData
                })
                return createInvitation
            })

            return {
                message: "Invitation sent successfully",
                delivery: "IN_APP",
                invitationData
            }
        }


        const createInvitation = await prisma.invitation.create(
            {
                data: invitationData
            }
        )

        const link = `${process.env.FRONTEND_URL}/auth/invite/${token}`


        const { error } = await resend.emails.send({
            from: 'DataPilot <onboarding@resend.dev>',
            to: email,
            subject: `You've been invited to DataPilot`,
            html: ` <h2>Join ${business.name}</h2>
            <p>You have been invited to join this business as an Analyst.</p>
            <a href="${link}">Accept Invitation</a>
            <p>This invitation expires in 24 hours.</p>`
        })

        if (error) {
            await prisma.invitation.delete(
                {
                    where: {
                        id: createInvitation.id
                    }
                }
            )

            throw new AppError(error.message, 500)
        }

        return {
            message: "Invitation sent successfully",
            delivery: "EMAIL",
            invitationData
        };

    }

    static async registerAnalyst(token: string, username: string, email: string, password: string) {

        const tokenHash = crypto.createHash('sha256').update(token).digest('hex')
        const now = new Date()
        const hashPassword = await bcrypt.hash(password, 10)


        return await prisma.$transaction(async (tx) => {

            const invitation = await tx.invitation.findUnique(
                {
                    where: {
                        tokenHash
                    }
                }
            )

            if (invitation?.email.toLowerCase() !== email.trim().toLowerCase()) {
                throw new AppError('Email is different from invitation', 404)
            }

            if (!invitation || invitation.expireAt < new Date() || invitation.acceptedAt) {
                throw new AppError('Invalid or expired invitation', 400)
            }

            const alreadyExist = await tx.user.findUnique(
                {
                    where: {
                        email
                    }
                }
            )

            if (alreadyExist) {
                throw new AppError('User is already exist', 409)
            }

            const accepted = await tx.invitation.updateMany(
                {
                    where: {
                        acceptedAt: null,
                        expireAt: { gt: now },
                        status: 'PENDING'
                    },
                    data: {
                        acceptedAt: now,
                        status: 'ACCEPTED'
                    }
                }
            )

            if (accepted.count === 0) {
                throw new AppError("Invitation has already been used", 400);
            }


            const createAnalyst = await tx.user.create(
                {
                    data: {
                        username,
                        email,
                        password: hashPassword,
                        role: 'BUSINESS_ANALYST'
                    }
                }
            )

            const businessMember = await tx.businessMember.create(
                {
                    data: {
                        userId: createAnalyst.id,
                        businessId: invitation.businessId,
                        role: 'ANALYST',
                    },
                    include: {
                        user: {
                            select: {
                                username: true,
                                email: true
                            }
                        }
                    }
                }
            )

            if (businessMember) {
                const content = [
                    `Username: ${businessMember.user.username}`,
                    `Email: ${businessMember.user.email}`,
                ].join('\n')

                const embedding = await embeddingModel(content)

                await tx.$executeRaw`
        INSERT INTO "SearchEmbedding" (
        "id",
        "businessMemberId",
        "content",
        "embedding",
        "embeddingModel",
        "createdAt",
        "updatedAt"
        )
        VALUES (
        ${randomUUID()},
        ${businessMember.id},
        ${content},
        ${JSON.stringify(embedding)}::vector(768),
        ${"gemini-embedding-2"},
        NOW(), NOW()
        )
        
        `
            }

            return createAnalyst
        })


    }

    static async getInvitation(request: NextRequest) {
        const analyst = await getAuthUser(request)

        const user = await prisma.user.findUnique(
            {
                where: {
                    id: analyst.userId
                }
            }
        )

        if (!user || user.role !== 'BUSINESS_ANALYST') {
            throw new Error('User is not found')
        }

        const getInvitation = await prisma.invitation.findMany(
            {
                where: {
                    email: user.email,
                    status: 'PENDING',
                    acceptedAt: null,
                    expireAt: {
                        gt: new Date()
                    }
                },
                orderBy: {
                    createdAt: 'desc'
                }
            }
        )

        return getInvitation
    }

    static async AcceptInvitation(request: NextRequest, id: string) {
        const analyst = await getAuthUser(request)

        const user = await prisma.user.findUnique(
            {
                where: {
                    id: analyst.userId
                }
            }
        )

        if (!user?.email) {
            throw new Error("User not found")
        }

        return await prisma.$transaction(async (tx) => {

            const invitation = await tx.invitation.findFirst(
                {
                    where: {
                        id,
                        status: 'PENDING',
                        email: user.email,
                        expireAt: { gt: new Date() }
                    }
                }
            )

            if (!invitation) {
                throw new Error("Invitation not found or already accepted")
            }

            const updateInvitation = await tx.invitation.updateMany(
                {
                    where: {
                        status: 'PENDING',
                        email: user?.email,
                        expireAt:{gt:new Date()}
                    },
                    data: {
                        status: 'ACCEPTED',
                        acceptedAt: new Date()
                    }
                }
            )

            const businessMember = await tx.businessMember.upsert(
                {
                    where: {
                        userId_businessId: {
                            userId: analyst.userId,
                            businessId: invitation.businessId
                        }
                    },
                    update: {
                        role: invitation.role
                    },
                    create: {
                        userId: analyst.userId,
                        businessId: invitation.businessId,
                        role: 'ANALYST'
                    },
                    select: {
                        user: true,
                        id: true,
                    }
                }
            )

            if (businessMember) {
                const content = [
                    `Username: ${businessMember.user.username}`,
                    `Email: ${businessMember.user.email}`,
                ].join('\n')

                const embedding = await embeddingModel(content)

                await tx.$executeRaw`
                 INSERT INTO "SearchEmbedding" (
                 "id",
                 "businessMemberId",
                 "content",
                 "embedding",
                 "embeddingModel",
                 "createdAt",
                 "updatedAt"
                 )
                 VALUES (
                 ${randomUUID()},
                 ${businessMember.id},
                 ${content},
                 ${JSON.stringify(embedding)}::vector(768),
                 ${"gemini-embedding-2"},
                 NOW(), NOW()
                 )`
            }


            return updateInvitation

        })
    }

    static async RejectInvitation(request: NextRequest, id: string) {
        const analyst = await getAuthUser(request)

        const user = await prisma.user.findUnique(
            {
                where: {
                    id: analyst.userId
                }
            }
        )

        const updateInvitation = await prisma.invitation.update(
            {
                where: {
                    id: id,
                    status: 'PENDING',
                    email: user?.email
                },
                data: {
                    status: 'REVOKED'
                }
            }
        )

        return updateInvitation
    }

}