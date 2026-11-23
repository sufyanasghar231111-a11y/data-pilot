import { NextRequest, NextResponse } from "next/server";
import { OAuth2Client } from 'google-auth-library'
import prisma from "@/libs/db";
import { createAccessToken } from "@/libs/auth/accessToken";
import { createRefreshToken } from "@/libs/auth/refreshToken";
import crypto from 'crypto'

export async function GET(request: NextRequest) {

    const { searchParams } = new URL(request.url)
    const forwardFor = request.headers.get('x-forward-for')
    const ip = forwardFor?.split(',')[0].trim() ?? 'Unknown'
    const userAgent = request.headers.get('user-agent') ?? "unknown"

    const code = searchParams.get('code')
    const state = searchParams.get('state')
    const error = searchParams.get('error')

    const saveState = request.cookies.get('google_oauth_state')?.value
    const codeVerifier = request.cookies.get('google_code_verifier')?.value

    if (error) {
        return NextResponse.redirect(
            new URL("/auth/login?error=google_denied", request.url)
        )
    }

    if (!state || !code || !saveState || !codeVerifier) {
        return NextResponse.json(
            { message: "Invalid google auth" },
            { status: 400 }
        )
    }

    if (state !== saveState) {
        return NextResponse.json(
            { message: "Invalid Oauth" },
            { status: 403 }
        )
    }

    try {

        const tokenResponse = await fetch(
            'https://oauth2.googleapis.com/token',
            {
                method: 'POST',
                headers: {
                    "Content-Type": "application/x-www-form-urlencoded",
                },
                body: new URLSearchParams({
                    code,
                    client_id: process.env.GOOGLE_CLIENT_ID!,
                    client_secret: process.env.GOOGLE_CLIENT_SECRET!,
                    redirect_uri: process.env.GOOGLE_CALLBACK_URL!,
                    grant_type: "authorization_code",
                    code_verifier: codeVerifier
                })
            }
        )

        const tokens = await tokenResponse.json()

        if (!tokenResponse.ok) {
            return NextResponse.json(
                {
                    message: "Google token failed"
                },
                {
                    status: 400
                }
            )
        }

        if (typeof tokens.id_token !== 'string') {

            return NextResponse.json(
                { message: "Google token is not provided id" },
                { status: 400 }
            )
        }

        const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID!)

        const ticket = await googleClient.verifyIdToken({
            idToken: tokens.id_token,
            audience: process.env.GOOGLE_CLIENT_ID!
        })

        const payload = ticket.getPayload()

        if (!payload) {
            return NextResponse.json(
                { message: "Invalid token" },
                { status: 401 }
            )
        }

        if (!payload.email || payload.email_verified !== true) {
            return NextResponse.json(
                { message: "Google email is not verify" },
                { status: 401 }
            )
        }

        const googleUser = {
            googleId: payload.sub,
            email: payload.email,
            username: payload.name,
            picture: payload.picture
        }

        const findAccount = await prisma.account.findFirst(
            {
                where: {
                    provider: 'google',
                    providerAccountId: googleUser.googleId,
                },
                include: {
                    user: true
                }
            }
        )

        const mode = request.cookies.get('google_auth_mode')?.value


        let user;

        if (findAccount) {
            user = findAccount.user

            if (mode === 'register') {

                const alreadyExist = await prisma.user.findFirst(
                    {
                        where: {
                            OR: [
                                { email: googleUser.email },
                                { username: googleUser.username }
                            ]
                        }
                    }
                )

                if (alreadyExist) {
                    return NextResponse.redirect(
                        new URL('/auth/register?error=account_exists', request.url)
                    )
                }
            }
        }
        else {

            if (mode === 'login') {
                return NextResponse.redirect(
                    new URL('/auth/login?error=account_not_found', request.url)
                )
            }

            const alreadyExist = await prisma.user.findFirst(
                {
                    where: {
                        OR: [
                            { email: googleUser.email },
                            { username: googleUser.username }
                        ]
                    }
                }
            )

            if (alreadyExist) {
                return NextResponse.redirect(
                    new URL('/auth/register?error=account_exists', request.url)
                )
            }

            user = await prisma.user.create(
                {
                    data: {
                        username: googleUser.username || googleUser.email.split('@')[0],
                        email: googleUser.email,
                        verify: true,
                        account: {
                            create: {
                                provider: 'google',
                                providerAccountId: googleUser.googleId
                            }
                        }

                    }
                }
            )
        }

        const refreshToken = await createRefreshToken(user.id, user.role)
        const refreshHash = crypto.createHash('sha256').update(refreshToken).digest('hex')

        const session = await prisma.logout.create(
            {
                data: {
                    userAgent,
                    ip,
                    userId: user.id,
                    refreshHash
                }
            }
        )

        await createAccessToken(user.id, user.role, session.id)

        const dashboard = user.role === 'BUSINESS_OWNER' ? '/owner/business' : '/analyst/dashboard'

        const response = NextResponse.redirect(
            new URL(dashboard, request.url)
        )

        response.cookies.set('refreshToken', refreshToken, {
            httpOnly: true,
            sameSite: 'lax',
            secure: process.env.NODE_ENV === 'production',
            maxAge: 7 * 24 * 60 * 1000
        })

        response.cookies.delete('google_oauth_state')
        response.cookies.delete('google_code_verifier')
        response.cookies.delete('google_auth_mode')

        return response
    }
    catch (err) {
        console.log(err);

        return NextResponse.json(
            { message: "Google auth failed" },
            { status: 500 }
        )
    }

}