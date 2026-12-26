import checkRole from "@/libs/auth/checkrouterole"
import { TeamService } from "@/services/backend/team.service"
import { AppError } from "@/utils/AppError"
import { NextRequest } from "next/server"

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ businessId: string, id: string }> }) {
    try {
        await checkRole(request, ['BUSINESS_OWNER'])

        const { businessId, id } = await params

        const deleteTeamMember = await TeamService.deleteTeamMember(request, businessId, id)

        return Response.json(
            {
                message: "Delete Message",
                deleteTeamMember
            },
            {
                status: 200
            }
        )
    }
    catch (err) {
        
        const message = err instanceof Error ? err.message : "Something Went Wrong"
        const status = err instanceof AppError ? err.statusCode : 500

        return Response.json(
            { message },
            { status }
        )
    }
}