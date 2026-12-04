import checkRole from "@/libs/auth/checkrouterole";
import { OwnerSettingService } from "@/services/backend/owner.setting.service";
import { AppError } from "@/utils/AppError";
import { NextRequest } from "next/server";

export async function PATCH(request: NextRequest) {
    try {
        await checkRole(request, ['BUSINESS_OWNER', 'BUSINESS_ANALYST'])

        const body = await request.json()

        const updatePerference = await OwnerSettingService.UpdatePreference(
            request, body.timeZone, body.dateFormat
        )

        return Response.json(
            {
                message: "Successful update",
                updatePerference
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