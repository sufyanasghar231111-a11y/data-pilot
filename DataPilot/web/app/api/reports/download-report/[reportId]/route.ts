import checkRole from "@/libs/auth/checkrouterole";
import { supabase } from "@/libs/supabase";
import { ReportService } from "@/services/backend/report.service";
import { AppError } from "@/utils/AppError";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest, { params }: { params: Promise<{ reportId: string }> }) {
    try {
        await checkRole(request, ['BUSINESS_ANALYST', 'BUSINESS_OWNER'])
        const { reportId } = await params

        const downLoadReport = await ReportService.downLoadReport(request, reportId)
        if (!downLoadReport.report.fileUrl) {
            throw new AppError('ReportFile is not found', 400)
        }
        const { data, error } = await supabase
            .storage.from('data-pilot-reports')
            .download(downLoadReport.report.fileUrl)

        if (error) {
            throw new Error("Failed to fetch report");
        }

        const file = await data.arrayBuffer()

        const extension = downLoadReport.report.format === 'PDF' ? 'pdf' : 'csv'
        const contentType = downLoadReport.report.format === 'PDF' ? 'application/pdf' : 'text/csv'

        return new NextResponse(file, {
            headers: {
                "Content-Type": contentType,
                "Content-Disposition":
                    `attachment; filename="${downLoadReport.report.reportName}.${extension}"`
            }
        })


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