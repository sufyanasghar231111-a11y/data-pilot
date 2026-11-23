import { createAccessToken } from "@/libs/auth/accessToken";
import { createRefreshToken } from "@/libs/auth/refreshToken";
import prisma from "@/libs/db";
import { OwnerService } from "@/services/backend/owner.service";
import { AppError } from "@/utils/AppError";
import { cookies } from "next/headers";
import { NextRequest } from "next/server";
import crypto from 'crypto'

export async function POST(request: NextRequest, { params }: { params: Promise<{ token: string }> }) {
    try {

        const forwardedFor = request.headers.get('x-forwarded-for')
        const ip = forwardedFor?.split(',')[0].trim() ?? 'Unknown'
        const userAgent = request.headers.get('user-agent') ?? 'Unknown'

        const { token } = await params
        const body = await request.json()

        const user = await OwnerService.registerAnalyst(token, body.username, body.email, body.password)

        const refreshToken = await createRefreshToken(user.id, user.role)
        const refreshHash = crypto.createHash('sha256').update(refreshToken).digest('hex')

        const session = await prisma.logout.create(
            {
                data: {
                    userId: user.id,
                    refreshHash,
                    ip,
                    userAgent
                }
            }
        )


        const accessToken = await createAccessToken(user.id, user.role, session.id)

        const cookieStore = await cookies()

        cookieStore.set('refreshToken', refreshToken, {
            httpOnly: true,
            sameSite: 'lax',
            secure: process.env.NODE_ENV === 'production',
            path: '/',
            maxAge: 7 * 24 * 60 * 60
        })


        return Response.json(
            {
                message: "Successful register",
                user,
                accessToken,
            },
            {
                status: 200
            }
        )
    }
    catch (err) {
        const message = err instanceof Error ? err.message : 'Something Went Wrong'
        const status = err instanceof AppError ? err.statusCode : 500

        return Response.json(
            {
                message
            },
            {
                status
            }
        )
    }
}