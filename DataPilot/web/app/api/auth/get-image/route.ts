import checkRole from "@/libs/auth/checkrouterole";
import { OwnerSettingService } from "@/services/backend/owner.setting.service";
import { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
    try {
        await checkRole(request, ['BUSINESS_OWNER', 'BUSINESS_ANALYST'])

        const user = await OwnerSettingService.GetImage(request)

        return Response.json(
            {
                message: "Successful get",
                user
            },
            {
                status: 200
            }
        )

    }
    catch (err) {
        const message = err instanceof Error ? err.message : "Something thing Wrong"
        return Response.json(
            {
                message
            },
            {
                status: 500
            }
        )
    }
}