import checkRole from "@/libs/auth/checkrouterole";
import { BusinessService } from "@/services/backend/business.service";
import { AppError } from "@/utils/AppError";
import { NextRequest } from "next/server";

export async function POST(request: NextRequest) {
    try {
        await checkRole(request, ['BUSINESS_OWNER'])

        const body = await request.json()

        const createBusiness = await BusinessService.businessCreate(
            request,
            body.name,
            body.description,
            body.industry
        )

        return Response.json(
            {
                message: "successful create",
                createBusiness
            },
            {
                status: 201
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