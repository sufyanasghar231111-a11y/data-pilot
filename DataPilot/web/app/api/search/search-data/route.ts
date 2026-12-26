import checkRole from "@/libs/auth/checkrouterole";
import { SearchService } from "@/services/backend/search.service";
import { AppError } from "@/utils/AppError";
import { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
    try {
        await checkRole(request, ['BUSINESS_ANALYST', 'BUSINESS_OWNER'])

        const searchData = await SearchService.getSearch(request)

        return Response.json(
            {
                message: "Successful get",
                searchData
            },
            {
                status: 200
            }
        )

    }
    catch (err) {
        console.log(err);
        
        const message = err instanceof Error ? err.message : 'Something Went Wrong'
        const status = err instanceof AppError ? err.statusCode : 500

        return Response.json(
            { message },
            { status }
        )
    }
}