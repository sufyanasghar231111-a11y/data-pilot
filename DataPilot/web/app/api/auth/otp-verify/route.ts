import { createAccessToken } from "@/libs/auth/accessToken";
import { createRefreshToken } from "@/libs/auth/refreshToken";
import prisma from "@/libs/db";
import { OtpService } from "@/services/backend/otp.service";
import { AppError } from "@/utils/AppError";
import { cookies } from "next/headers";
import crypto from 'crypto'
import { NextRequest } from "next/server";

export async function POST(request: NextRequest) {
    try {
        const forwardFor = request.headers.get('x-forwarded-for')
        const ip = forwardFor?.split(',')[0].trim() ?? 'Unknown'
        const userAgent = request.headers.get('user-agent') ?? 'unkown'

        const body = await request.json()

        const user = await OtpService.otpVerify(body.otp, request)

        const refreshToken = await createRefreshToken(user.id, user.role)
        const refreshHash = crypto.createHash('sha256').update(refreshToken).digest('hex')

        const session = await prisma.logout.create({
            data: {
                userId: user.id,
                refreshHash,
                ip,
                userAgent
            }
        })

        const accessToken = await createAccessToken(user.id, user.role, session.id)
        const cookieStore = await cookies()
        cookieStore.set('refreshToken', refreshToken, {
            httpOnly:true,
            sameSite:'lax',
            
        })

        cookieStore.delete("register");

        return Response.json(
            {
                message: "Successful verify",
                user,
                accessToken
            },
            {
                status: 200
            }
        )

    }
    catch (err) {
        const message = err instanceof Error ? err.message : "Something Went Wrong"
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