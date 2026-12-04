import checkRole from "@/libs/auth/checkrouterole";
import { OwnerSettingService } from "@/services/backend/owner.setting.service";
import { AppError } from "@/utils/AppError";
import { NextRequest } from "next/server";

export async function PATCH(request: NextRequest) {
    try {
        await checkRole(request, ['BUSINESS_OWNER', 'BUSINESS_ANALYST'])

        const formData = await request.formData()

        const username = formData.get('username')?.toString()
        const email = formData.get('email')?.toString()
        const file = formData.get('pfp')
        const pfp = file instanceof File ? file : undefined
        const removePfp = formData.get('removePfp') === 'true'

        const updateProfile = await OwnerSettingService.ProfileUpdate(
            request,
            username,
            email,
            pfp,
            removePfp
        )

        return Response.json(
            {
                message: "Successful update",
                updateProfile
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