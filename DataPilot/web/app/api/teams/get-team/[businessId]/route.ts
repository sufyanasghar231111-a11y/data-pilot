import checkRole from "@/libs/auth/checkrouterole";
import { TeamService } from "@/services/backend/team.service";
import { AppError } from "@/utils/AppError";
import { NextRequest } from "next/server";

export async function GET(request: NextRequest, { params }: { params: Promise<{ businessId: string }> }) {
    try {

        await checkRole(request, ['BUSINESS_OWNER'])
        const { businessId } = await params

        const [getTeamMember, pendingRequest, invitationPercentage] = await TeamService.getTeamMember(request, businessId)

        return Response.json(
            {
                message: "Successful get",
                getTeamMember, pendingRequest, invitationPercentage
            },
            { status: 200 }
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