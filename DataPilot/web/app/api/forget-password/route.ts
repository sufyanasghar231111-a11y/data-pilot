import { PasswordService } from "@/services/backend/forgetPassword.service";
import { AppError } from "@/utils/AppError";
import { NextRequest } from "next/server";

export async function POST(request: NextRequest) {
    try {

        const body = await request.json()

        const forgetPassword = await PasswordService.forgetPassword(body.email)

        return Response.json(
            {
                message: "Successful send url",
                forgetPassword
            },
            { status: 201 }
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