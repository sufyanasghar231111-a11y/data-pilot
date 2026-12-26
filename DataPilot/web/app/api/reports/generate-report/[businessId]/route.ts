import checkRole from "@/libs/auth/checkrouterole";
import { ReportService } from "@/services/backend/report.service";
import { AppError } from "@/utils/AppError";
import { NextRequest } from "next/server";

export async function POST(request: NextRequest, { params }: { params: Promise<{ businessId: string }> }) {
    try {
        await checkRole(request, ['BUSINESS_ANALYST', 'BUSINESS_OWNER'])

        const { businessId } = await params

        const body = await request.json()

        const generateReport = await ReportService.generateReport(request, businessId, body.reportName, body.reportType, body.format)

        return Response.json(
            {
                message: "Successful generate",
                generateReport
            },
            { status: 200 }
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