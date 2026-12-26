import checkRole from "@/libs/auth/checkrouterole";
import { SingleBusinessDashBoardService } from "@/services/backend/singlebusinessDashBoard.service";
import { AppError } from "@/utils/AppError";
import { NextRequest } from "next/server";

export async function GET(request: NextRequest, { params }: { params: Promise<{ businessId: string }> }) {
    try {
        await checkRole(request, ['BUSINESS_ANALYST', 'BUSINESS_OWNER'])

        const { businessId } = await params

        const [recentActivity, recentReport] = await SingleBusinessDashBoardService.RecentActivity(request, businessId)

        return Response.json(
            {
                message: "Successful get",
                recentActivity, recentReport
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