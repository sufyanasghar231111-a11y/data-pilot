import { AppError } from "@/utils/AppError";
import { createHash, randomBytes } from "crypto";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
    try {

        const mode = request.nextUrl.searchParams.get('mode')

        if (mode !== 'login' && mode !== 'register') {
            return NextResponse.json(
                { message: "Auth Wrong mode" },
                { status: 400 }
            )
        }

        const state = randomBytes(32).toString('hex')
        const codeVerifier = randomBytes(32).toString('base64url')

        const codeChallenge = createHash('sha256').update(codeVerifier).digest('base64url')

        const gitHubUrl = new URL(
            "https://github.com/login/oauth/authorize"
        )

        gitHubUrl.searchParams.set(
            'client_id',
            process.env.GITHUB_CLIENT_ID!
        )

        gitHubUrl.searchParams.set(
            'redirect_uri',
            process.env.GITHUB_CALLBACK_URL!
        )

        gitHubUrl.searchParams.set("response_type", "code");
        gitHubUrl.searchParams.set('scope', 'read:user user:email')
        gitHubUrl.searchParams.set('state', state)

        gitHubUrl.searchParams.set('code_challenge', codeChallenge);
        gitHubUrl.searchParams.set('code_challenge_method', 'S256')

        const response = NextResponse.redirect(gitHubUrl)

        const cookieOptions = {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax" as const,
            maxAge: 600,
            path: "/"
        };

        response.cookies.set('github_oauth_state', state, cookieOptions)
        response.cookies.set("github_code_verifier", codeVerifier, cookieOptions)
        response.cookies.set('github_auth_mode', mode, cookieOptions)

        return response
    }
    catch (err) {
        const message = err instanceof Error ? err.message : 'Something Went Wrong'
        const status = err instanceof AppError ? err.statusCode : 500

        return Response.json(
            { message },
            { status }
        )
    }
}