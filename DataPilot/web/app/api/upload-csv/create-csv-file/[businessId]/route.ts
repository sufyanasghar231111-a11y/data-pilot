import checkRole from "@/libs/auth/checkrouterole";
import { UploadCsvService } from "@/services/backend/uploadcsv.service";
import { AppError } from "@/utils/AppError";
import { NextRequest } from "next/server";

export async function POST(request: NextRequest, { params }: { params: Promise<{ businessId: string }> }) {
    try {
        await checkRole(request, 'BUSINESS_OWNER')
        const { businessId } = await params

        const formData = await request.formData()
        const file = formData.get('csv')
        const csv = file instanceof File ? file : undefined
        if (!csv) {
            throw new AppError('CSV file is required', 400)
        }

        const dataSet = await UploadCsvService.uploadCSV(request, csv, businessId)

        return Response.json(
            {
                message: "Successful create",
                dataSet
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