import { AppError } from "@/utils/AppError";
import { createHash, randomBytes } from "crypto";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
    try {

        const state = randomBytes(32).toString('hex')

        const codeVerifier = randomBytes(32).toString('base64url')

        const codeChallenge = createHash('sha256').update(codeVerifier).digest('base64url')

        const googleUrl = new URL(
            'https://accounts.google.com/o/oauth2/v2/auth'
        )

        googleUrl.searchParams.set(
            'client_id',
            process.env.GOOGLE_CLIENT_ID!
        )

        googleUrl.searchParams.set(
            'redirect_uri',
            process.env.GOOGLE_CALLBACK_URL!
        )

        googleUrl.searchParams.set('response_type', 'code')
        googleUrl.searchParams.set('scope', 'openid email profile')
        googleUrl.searchParams.set('state', state)

        googleUrl.searchParams.set(
            'code_challenge',
            codeChallenge
        )

        googleUrl.searchParams.set(
            'code_challenge_method',
            'S256'
        )

        googleUrl.searchParams.set('prompt', 'select_account')

        const response = NextResponse.redirect(googleUrl)

        const cookieOptions = {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax" as const,
            maxAge: 600,
            path: "/"
        };

        const mode = request.nextUrl.searchParams.get('mode')
        
        response.cookies.set('google_auth_mode', mode || 'login', cookieOptions)
        response.cookies.set('google_oauth_state', state, cookieOptions)
        response.cookies.set('google_code_verifier', codeVerifier, cookieOptions)

        return response

    }
    catch (err) {
        const message = err instanceof Error ? err.message : "Something Went Wrong"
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