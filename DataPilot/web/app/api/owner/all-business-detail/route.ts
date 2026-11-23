import checkRole from "@/libs/auth/checkrouterole";
import { BusinessService } from "@/services/backend/business.service";
import { AppError } from "@/utils/AppError";
import { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
    try {
        await checkRole(request, ['BUSINESS_OWNER'])

        const [totalBusiness, activeBusiness, inactiveBusiness, suspendedBusiness, totalAnalyst, newTotal, newActive, newInActive, newSuspended, newAnalyst] = await BusinessService.AllBusinessDetail(request)

        return Response.json(
            {
                message: "Successful get Business",
                totalBusiness, activeBusiness, inactiveBusiness, suspendedBusiness, totalAnalyst,
                newTotal, newActive, newInActive, newSuspended, newAnalyst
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