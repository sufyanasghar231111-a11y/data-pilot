import { Role } from "@/app/generated/prisma/enums";
import getAuthUser from "@/libs/auth/getAuthUser";
import prisma from "@/libs/db";
import { AppError } from "@/utils/AppError";
import bcrypt from "bcryptjs";
import { jwtVerify } from "jose";
import { cookies } from "next/headers";
import { NextRequest } from "next/server";
import { resend } from "./owner.service";
import { htmlGenerate, otpGenerate } from "@/utils/createOtp";
import redis from "@/libs/redis";

export class AuthService {
    static async register(username: string, email: string, password: string, role: Role) {

        const alreadyExist = await prisma.user.findFirst(
            {
                where: {
                    OR: [
                        { username },
                        { email }
                    ]
                }
            }
        )

        if (alreadyExist) {

            if (alreadyExist.verify) {
                throw new AppError('User is already exist', 400)
            }

            if (!alreadyExist.verify) {

                const otp = otpGenerate()

                const html = htmlGenerate(otp)
                const hashedOtp = await bcrypt.hash(String(otp), 10);

                await redis.set(
                    `otp:${email}`,
                    hashedOtp,
                    "EX",
                    900
                )

                const { data, error } = await resend.emails.send({
                    from: 'DataPilot <onboarding@resend.dev>',
                    to: email,
                    subject: 'Otp Verify',
                    html
                })

                return alreadyExist

            }

        }

        const hashPassword = await bcrypt.hash(password, 10)

        const user = await prisma.user.create(
            {
                data: {
                    username,
                    email,
                    password: hashPassword,
                    role: role
                }
            }
        )

        const otp = otpGenerate()

        const html = htmlGenerate(otp)
        const hashedOtp = await bcrypt.hash(String(otp), 10);

        await redis.set(
            `otp:${email}`,
            hashedOtp,
            "EX",
            900
        )



        const { data, error } = await resend.emails.send({
            from: 'DataPilot <onboarding@resend.dev>',
            to: email,
            subject: 'Otp Verify',
            html
        })

        if (error) {
            await redis.del(`otp:${email}`)
            throw new Error(error.message)
        }


        return user

    }

    static async login(email: string, password: string) {

        if (!email || !password) {
            throw new Error('All field is required')
        }

        const user = await prisma.user.findUnique(
            {
                where: {
                    email
                }
            }
        )

        if (!user?.verify) {
            throw new AppError('user is not verify', 400)
        }

        if (!user) {
            throw new Error('user is not found')
        }

        if (!user.password) {
            throw new Error('Incorrect Password')
        }


        const hashPassword = await bcrypt.compare(password, user.password)
        if (!hashPassword) {
            throw new Error('Incorrect Password')
        }

        return user

    }

    static async tokenRotation() {
        const cookieStore = await cookies()

        const token = cookieStore.get('refreshToken')?.value

        if (!token) {
            throw new AppError('Token is not Provided', 401)
        }

        const secret = new TextEncoder().encode(process.env.REFRESH_TOKEN)

        const { payload } = await jwtVerify(token, secret)

        const user = await prisma.user.findUnique(
            {
                where: {
                    id: payload.userId as string
                }
            }
        )


        if (!user) {
            throw new AppError('User is not found', 404)
        }

        return user

    }

    static async getUser(request: NextRequest) {
        const user = await getAuthUser(request)

        const loginUser = await prisma.user.findUnique(
            {
                where: {
                    id: user.userId
                }
            }
        )

        if (!loginUser) {
            throw new Error('User is not found')
        }

        return loginUser
    }

}