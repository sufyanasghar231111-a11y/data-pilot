import checkRole from "@/libs/auth/checkrouterole";
import { BusinessService } from "@/services/backend/business.service";
import { AppError } from "@/utils/AppError";
import { NextRequest } from "next/server";

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        await checkRole(request, 'BUSINESS_OWNER')

        const { id } = await params

        const body = await request.json()

        const updateBusiness = await BusinessService.updateBusiness(request, id, body.name, body.description, body.industry)

        return Response.json(
            {
                message: "successful update",
                updateBusiness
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