import { AuthService } from "@/services/backend/auth.service"
import { SignJWT } from "jose"
import { cookies } from "next/headers"
import { NextRequest } from "next/server"

export async function POST(request: NextRequest) {
    try {

        const body = await request.json()

        const user = await AuthService.register(
            body.username,
            body.email,
            body.password,
            body.role
        )

        const secret = new TextEncoder().encode(process.env.REFRESH_TOKEN)

        const register = await new SignJWT({
            userId: user.id,
            email: user.email
        }).setProtectedHeader({ alg: "HS256" })
            .setIssuedAt()
            .setExpirationTime('10m')
            .sign(secret)

        const cookieStore = await cookies()

        cookieStore.set('register', register, {
            httpOnly: true,
            sameSite: 'lax',
            secure: process.env.NODE_ENV === 'production',
            maxAge: 600,
            path: '/'
        })



        return Response.json(
            {
                message: "successful register",
                user,
                // accessToken
            },
            {
                status: 200
            }
        )
    }
    catch (err) {
        const message = err instanceof Error ? err.message : "Something thing Wrong"
        return Response.json(
            {
                message
            },
            {
                status: 500
            }
        )
    }
}