import prisma from "@/libs/db";
import redis from "@/libs/redis";
import { AppError } from "@/utils/AppError";
import bcrypt from "bcryptjs";
import { jwtVerify } from "jose";
import { NextRequest } from "next/server";

export class OtpService {
    static async otpVerify(otp: string, request: NextRequest) {

        const refreshToken = request.cookies.get('register')?.value

        if (!refreshToken) {
            throw new AppError('Verification Session Expired', 400)
        }

        const secret = new TextEncoder().encode(process.env.REFRESH_TOKEN)

        const { payload } = await jwtVerify(refreshToken, secret)

        if (typeof payload.email !== 'string') {
            throw new AppError('Invalid email in token', 400)
        }

        const email: string = payload.email

        const redisOtp = await redis.get(`otp:${email}`)

        if (!redisOtp) {
            throw new AppError('Otp is Expired', 400)
        }

        const otpHash = await bcrypt.compare(otp, redisOtp)

        if (!otpHash) {
            throw new AppError("Otp is Not match", 400)
        }

        const user = await prisma.user.findFirst(
            {
                where: {
                    email
                }
            }
        )

        if (!user) {
            throw new Error('user is not found')
        }

        if (user.verify) {
            throw new AppError("Account is already verified", 400);
        }

        const updateUser = await prisma.user.update(
            {
                where: {
                    id: user.id,
                },
                data: {
                    verify: true
                }
            }
        )

        await redis.del(`otp:${email}`)

        return updateUser

    }

    static async getOtpToken(request: NextRequest) {
        const refreshToken = request.cookies.get('register')?.value

        if (!refreshToken) {
            throw new AppError('Verify session is expire', 400)
        }

        const secret = new TextEncoder().encode(process.env.REFRESH_TOKEN)

        const { payload } = await jwtVerify(refreshToken, secret)
        if (typeof payload.userId !== 'string') {
            throw new AppError('Invalid session', 400)
        }

        const user = await prisma.user.findFirst(
            {
                where: {
                    id: payload.userId
                },
                select: {
                    id: true,
                    email: true,
                    username: true
                }
            }
        )

        if (!user) {
            throw new AppError('User is not found', 404)
        }

        return user
    }
}