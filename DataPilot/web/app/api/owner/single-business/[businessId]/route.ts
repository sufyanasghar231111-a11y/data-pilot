import checkRole from "@/libs/auth/checkrouterole";
import prisma from "@/libs/db";
import { BusinessService } from "@/services/backend/business.service";
import { AppError } from "@/utils/AppError";
import { NextRequest } from "next/server";

export async function GET(request: NextRequest, { params }: { params: Promise<{ businessId: string }> }) {
    try {
        await checkRole(request, ['BUSINESS_OWNER'])

        const { businessId } = await params

        const singleBusiness = await BusinessService.getSingleBusiness(
            request, businessId
        )

        return Response.json(
            {
                message: "Successful get single",
                singleBusiness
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