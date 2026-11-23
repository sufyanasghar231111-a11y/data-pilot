import checkRole from "@/libs/auth/checkrouterole";
import { AnalyticsService } from "@/services/backend/analytics.service";
import { AppError } from "@/utils/AppError";
import { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
    try {
        await checkRole(request, 'BUSINESS_OWNER')

        const [totalReport, totalReportPercentage, compareAnalyst, compareBusiness] = await AnalyticsService.analyticSerivce(request)


        return Response.json(
            {
                message: "Successful get stat",
                totalReport, totalReportPercentage, compareAnalyst, compareBusiness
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