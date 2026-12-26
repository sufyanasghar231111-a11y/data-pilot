import checkRole from "@/libs/auth/checkrouterole";
import { ReportService } from "@/services/backend/report.service";
import { AppError } from "@/utils/AppError";
import { NextRequest } from "next/server";

export async function GET(request: NextRequest, { params }: { params: Promise<{ businessId: string }> }) {
    try {
        await checkRole(request, ['BUSINESS_ANALYST', 'BUSINESS_OWNER'])

        const { businessId } = await params

        const [getReport, totalReport, totalDownLoad, totalComplete, totalFailed, totalPercentage, totalCompletePercentage, totalDownloadPercentage, totalFailedReportPercentage, hasMore] = await ReportService.getReport(request, businessId)

        return Response.json(
            {
                message: "Successful get",
                getReport, totalReport, totalDownLoad, totalComplete, totalFailed, totalPercentage, totalCompletePercentage, totalDownloadPercentage, totalFailedReportPercentage, hasMore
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