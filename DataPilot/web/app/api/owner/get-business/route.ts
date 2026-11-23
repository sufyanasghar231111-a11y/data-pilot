import checkRole from "@/libs/auth/checkrouterole";
import { BusinessService } from "@/services/backend/business.service";
import { AppError } from "@/utils/AppError";
import { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
    try {
        await checkRole(request, ['BUSINESS_OWNER'])

        const getBusiness = await BusinessService.getBusinessGet(request)

        return Response.json(
            {
                message: "Successful get",
                getBusiness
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