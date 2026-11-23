import checkRole from "@/libs/auth/checkrouterole";
import { OwnerService } from "@/services/backend/owner.service";
import { AppError } from "@/utils/AppError";
import { NextRequest } from "next/server";

export async function POST(request: NextRequest, { params }: { params: Promise<{ id: string }> },) {
    try {

        await checkRole(request, ['BUSINESS_OWNER'])

        const { id } = await params
        const body = await request.json()

        const createInvitation = await OwnerService.AddAnalyst(request, id, body.email)

        return Response.json(
            {
                message: "Successful get",
                createInvitation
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