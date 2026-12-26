import checkRole from "@/libs/auth/checkrouterole";
import { SingleBusinessDashBoardService } from "@/services/backend/singlebusinessDashBoard.service";
import { AppError } from "@/utils/AppError";
import { NextRequest } from "next/server";

export async function GET(request: NextRequest, { params }: { params: Promise<{ businessId: string }> }) {
    try {
        await checkRole(request, 'BUSINESS_OWNER')
        const { businessId } = await params

        const [totalMember, memberPercentage, totalReport, reportPercentage, totalDataSet, datasetPercentage, statusActive, statusInActive, statusSuspended, newThisMonthTeam, newThisMonthDataSet, newThisMonthReport] = await SingleBusinessDashBoardService.DashBoardStat(request, businessId)

        return Response.json(
            {
                message: "Successful get",
                totalMember, memberPercentage, totalReport, reportPercentage, totalDataSet, datasetPercentage, statusActive, statusInActive, statusSuspended, newThisMonthTeam, newThisMonthDataSet, newThisMonthReport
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
            { message },
            { status }
        )
    }
}