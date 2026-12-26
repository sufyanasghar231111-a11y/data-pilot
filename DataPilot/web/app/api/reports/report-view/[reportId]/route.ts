import checkRole from "@/libs/auth/checkrouterole";
import { supabase } from "@/libs/supabase";
import { ReportService } from "@/services/backend/report.service";
import { AppError } from "@/utils/AppError";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest, { params }: { params: Promise<{ reportId: string }> }) {
    try {
        await checkRole(request, ['BUSINESS_ANALYST', 'BUSINESS_OWNER'])
        const { reportId } = await params

        const reportView = await ReportService.reportView(request, reportId)

        if (!reportView.fileUrl) {
            throw new Error('File is not provide')
        }

        const { data, error } = await supabase.storage
            .from('data-pilot-reports')
            .createSignedUrl(reportView.fileUrl, 600)

        if (error) {
            throw new Error('failed to get')
        }

        return Response.json(
            {
                message: "Successful get",
                data,
                reportView
            },
            {
                status: 200
            }
        )

    }
    catch (err) {
        console.log(err)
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