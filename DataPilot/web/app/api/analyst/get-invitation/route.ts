import checkRole from "@/libs/auth/checkrouterole";
import { OwnerService } from "@/services/backend/owner.service";
import { AppError } from "@/utils/AppError";
import { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
    try {
        await checkRole(request, 'BUSINESS_ANALYST')

        const getInvitation = await OwnerService.getInvitation(request)

        return Response.json(
            {
                message: "Successful",
                getInvitation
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