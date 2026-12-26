import checkRole from "@/libs/auth/checkrouterole";
import { ReportService } from "@/services/backend/report.service";
import { AppError } from "@/utils/AppError";
import { NextRequest } from "next/server";

export async function GET(request: NextRequest, { params }: { params: Promise<{ reportId: string }> }) {
    try {
        await checkRole(request, ['BUSINESS_ANALYST', 'BUSINESS_OWNER'])

        const { reportId } = await params

        const findReport = await ReportService.reportStatus(request, reportId)

        return Response.json(
            {
                message: "Successful get",
                findReport
            },
            { status: 200 }
        )
    }
    catch (err) {
        console.log(err);
        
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