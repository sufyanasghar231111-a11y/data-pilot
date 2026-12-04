import checkRole from "@/libs/auth/checkrouterole";
import { AnalystService } from "@/services/backend/analyst.service";
import { AppError } from "@/utils/AppError";
import { NextRequest } from "next/server";

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        await checkRole(request, 'BUSINESS_ANALYST')
        const { id } = await params

        const getSingle = await AnalystService.getSingleBusiness(request, id)

        return Response.json(
            {
                message: "successful accept",
                getSingle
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