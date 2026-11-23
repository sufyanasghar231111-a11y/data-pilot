import getAuthUser from "@/libs/auth/getAuthUser";
import prisma from "@/libs/db";
import { AppError } from "@/utils/AppError";
import { NextRequest } from "next/server";
import { ProfileUpload } from "../ProfileService/supabase";
import { createSignUrl } from "@/utils/supabaseSignUrl";

export class OwnerSettingService {

    static async ProfileUpdate(request: NextRequest, username?: string, email?: string, pfp?: File, removePfp?: boolean) {
        const user = await getAuthUser(request)

        let filePath: string | undefined

        if (removePfp && !(pfp instanceof File)) {
            await prisma.user.update({
                where: {
                    id: user.userId
                },
                data: {
                    pfp: ''
                }
            })
        } else if (pfp && pfp.size > 0) {
            const types: Record<string, string> = {
                "image/jpeg": "jpg",
                "image/png": "png",
                "image/webp": "webp",
            }

            const extension = types[pfp.type]
            if (!extension) {
                throw new AppError('image must be jpg, png andn webp', 404)
            }

            if (pfp.size > 2 * 1024 * 1024) {
                throw new AppError('image size must be 2mb', 400)
            }

            const buffer = Buffer.from(await pfp.arrayBuffer())

            filePath = await ProfileUpload(
                buffer,
                pfp.type,
                user.userId,
                extension
            )

        }

        const alreadyExist = await prisma.user.findFirst(
            {
                where: {
                    id: {
                        not: user.userId
                    },
                    email: email,
                }
            }
        )

        if (alreadyExist) {
            throw new AppError('Email is already exist', 409)
        }

        const updateProfile = await prisma.user.update(
            {
                where: {
                    id: user.userId
                },
                data: {
                    ...(username !== undefined && { username }),
                    ...(email !== undefined && { email }),
                    ...(pfp !== undefined && { pfp: filePath }),
                }
            }
        )

        return updateProfile

    }

    static async UpdatePreference(request: NextRequest, timeZone?: string, dateFormat?: string) {
        const user = await getAuthUser(request)

        const allowedTimeZone = new Set([
            "Asia/Karachi",
            "UTC",
            "Europe/London",
            "America/New_York",
            "Asia/Dubai",
            "Asia/Tokyo",
            "Asia/Kolkata",
            "Europe/Paris",
            "America/Los_Angeles",
            "Australia/Sydney"
        ])

        const allowedDateFormat = new Set([
            'YYYY-MM-DD',
            'MM-DD-YYYY',
            'DD-MM-YYYY',
            'DD-MMM-YYYY',
            'MMM DD, YYYY'
        ])

        if (timeZone !== undefined) {
            if (typeof timeZone !== 'string' || !allowedTimeZone.has(timeZone)) {
                throw new AppError('Invalid Time zone', 400)
            }
        }

        if (dateFormat !== undefined) {
            if (typeof dateFormat !== 'string' || !allowedDateFormat.has(dateFormat)) {
                throw new AppError('Invalid date format', 400)
            }
        }

        const updatePerference = await prisma.user.update(
            {
                where: {
                    id: user.userId
                },
                data: {
                    ...(timeZone !== undefined && { timeZone }),
                    ...(dateFormat !== undefined && { dateFormat }),
                },
                select: {
                    id: true, username: true, email: true, pfp: true, timeZone: true, dateFormat: true
                }
            }
        )

        return updatePerference

    }

    static async GetImage(request: NextRequest) {
        const user = await getAuthUser(request)

        const findUser = await prisma.user.findUnique(
            {
                where: {
                    id: user.userId
                },
                select: {
                    id: true, username: true, email: true, pfp: true
                }
            }
        )

        if (!findUser) {
            throw new Error('user is not found')
        }

       const userImage= await createSignUrl(findUser.pfp)

        return userImage

    }

}