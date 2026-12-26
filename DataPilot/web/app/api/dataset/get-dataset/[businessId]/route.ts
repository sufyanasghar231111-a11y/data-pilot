import checkRole from "@/libs/auth/checkrouterole";
import { DataSetService } from "@/services/backend/dataset.service";
import { AppError } from "@/utils/AppError";
import { NextRequest } from "next/server";

export async function GET(request: NextRequest, { params }: { params: Promise<{ businessId: string }> }) {
    try {
        await checkRole(request, ['BUSINESS_ANALYST', 'BUSINESS_OWNER'])

        const { businessId } = await params

        const [getDataSet, totalDataSet, completeDataSet, processDataSet, failedDataSet, percentageOfTotal, percentageOfComplete, percentageOfProcess, percentageOfFailed, hasMore] = await DataSetService.getDataSet(request, businessId)

        return Response.json(
            {
                message: "Successful get",
                getDataSet, totalDataSet, completeDataSet, processDataSet, failedDataSet, percentageOfTotal, percentageOfComplete, percentageOfProcess, percentageOfFailed, hasMore
            },
            { status: 200 }
        )

    } catch (err) {
        const message = err instanceof Error ? err.message : "something went wrong"
        const status = err instanceof AppError ? err.statusCode : 500

        return Response.json(
            { message },
            { status }
        )

    }
}