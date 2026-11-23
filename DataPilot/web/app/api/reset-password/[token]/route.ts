import { PasswordService } from "@/services/backend/forgetPassword.service";
import { AppError } from "@/utils/AppError";
import { NextRequest } from "next/server";

export async function POST(request: NextRequest, { params }: { params: Promise<{ token: string }> }) {
    try {

        const body = await request.json()
        const { token } = await params

        const resetPassword = await PasswordService.resetPassword(token, body.password, body.confirmPassword)

        return Response.json(
            {
                message: "Successful resepassword",
                resetPassword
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