import prisma from "@/libs/db";
import { AppError } from "@/utils/AppError";
import { createHash, randomBytes } from "crypto";
import { resend } from "./owner.service";
import bcrypt from "bcryptjs";

export class PasswordService {
    static async forgetPassword(email: string) {

        const findEmail = await prisma.user.findUnique(
            {
                where: {
                    email
                }
            }
        )

        if (!findEmail) {
            throw new AppError("Email is not found", 404)
        }

        const token = randomBytes(32).toString('hex')
        const hashToken = createHash('sha256').update(token).digest('hex')

        const user = await prisma.user.update(
            {
                where: {
                    id: findEmail.id
                },
                data: {
                    resetToken: hashToken,
                    resetTokenExpire: new Date(Date.now() + 1000 * 60 * 15)
                },
                select: {
                    id: true,
                    email: true,
                    username: true,
                    resetToken: true,
                    resetTokenExpire: true,
                }
            }
        )

        const link = `${process.env.FRONTEND_URL}/reset-password/${token}`

        const { error } = await resend.emails.send({
            from: 'DataPilot <onboarding@resend.dev>',
            to: email,
            subject: "Password reset",
            html: `<a href='${link}'>Reset link</a>`
        })

        if (error) {
            const user = await prisma.user.update(
                {
                    where: {
                        id: findEmail.id
                    },
                    data: {
                        resetToken: null,
                        resetTokenExpire: null
                    }
                }
            )
            return user
        }

        return user

    }

    static async resetPassword(token: string, password: string, confirmPassword: string) {

        const hashToken = createHash('sha256').update(token).digest('hex')

        const findToken = await prisma.user.findFirst(
            {
                where: {
                    resetToken: hashToken,
                    resetTokenExpire: {
                        gt: new Date()
                    }
                }
            }
        )

        if (!findToken) {
            throw new AppError('Unauthorized', 401)
        }

        if (!findToken.resetTokenExpire || findToken.resetTokenExpire < new Date()) {
            throw new AppError('Token has been Expired', 400)
        }

        if (password !== confirmPassword) {
            throw new AppError('Password is not match', 400)
        }

        const hashPassword = await bcrypt.hash(password, 10)

        const user = await prisma.user.update(
            {
                where: {
                    id: findToken.id
                },
                data: {
                    password: hashPassword,
                    resetToken: null,
                    resetTokenExpire: null
                },
                select: {
                    id: true,
                    username: true,
                    email: true,
                }
            }
        )

        return user

    }
}