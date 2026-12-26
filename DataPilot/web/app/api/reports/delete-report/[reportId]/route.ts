import checkRole from "@/libs/auth/checkrouterole";
import { ReportService } from "@/services/backend/report.service";
import { AppError } from "@/utils/AppError";
import { NextRequest } from "next/server";

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ reportId: string }> }) {
    try {
        await checkRole(request, ['BUSINESS_OWNER'])

        const { reportId } = await params

        const deleteReport = await ReportService.deleteReport(request, reportId)

        return Response.json(
            {
                message: "Successful delete",
                deleteReport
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