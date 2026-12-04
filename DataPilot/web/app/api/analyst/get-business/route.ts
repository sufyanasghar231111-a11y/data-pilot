import checkRole from "@/libs/auth/checkrouterole";
import { AnalystService } from "@/services/backend/analyst.service";
import { AppError } from "@/utils/AppError";
import { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
    try {
        await checkRole(request, 'BUSINESS_ANALYST')

        const getBusiness = await AnalystService.GetBusiness(request)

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