import { createAccessToken } from "@/libs/auth/accessToken";
import { createRefreshToken } from "@/libs/auth/refreshToken";
import prisma from "@/libs/db";
import { createHash } from "crypto";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {

    const forwardFor = request.headers.get('x-forward-for')
    const ip = forwardFor?.split(',')[0].trim() ?? 'Unknown'
    const userAgent = request.headers.get('user-agent') ?? "unknown"

    const { searchParams } = new URL(request.url)
    const code = searchParams.get('code')
    const state = searchParams.get('state')
    const error = searchParams.get('error')

    const savedState = request.cookies.get('github_oauth_state')?.value
    const codeVerifier = request.cookies.get('github_code_verifier')?.value
    const mode = request.cookies.get('github_auth_mode')?.value

    if (error) {
        return NextResponse.redirect(
            new URL('/auth/login?error=github_denied', request.url)
        )
    }

    if (!state || !savedState || !codeVerifier || !code) {
        return NextResponse.json(
            { message: "Invalid google auth" },
            { status: 400 }
        )
    }

    if (state !== savedState) {
        return NextResponse.json(
            { message: "Invalid Oauth" },
            { status: 400 }
        )
    }

    try {
        const tokenResponse = await fetch(
            'https://github.com/login/oauth/access_token',
            {
                method: "POST",
                headers: {
                    "Accept": "application/json",
                    "Content-Type": "application/x-www-form-urlencoded"
                },
                body: new URLSearchParams({
                    client_id: process.env.GITHUB_CLIENT_ID!,
                    code,
                    client_secret: process.env.GITHUB_CLIENT_SECRET!,
                    redirect_uri: process.env.GITHUB_CALLBACK_URL!,
                    code_verifier: codeVerifier
                })
            }
        )

        const tokens = await tokenResponse.json()

        if (!tokenResponse.ok || !tokens.access_token) {
            return NextResponse.json(
                { message: "Google auth failed" },
                { status: 400 }
            )
        }

        const profileResponse = await fetch('https://api.github.com/user',
            {
                headers: {
                    Authorization: `Bearer ${tokens.access_token}`,
                    Accept: "application/vnd.github+json"
                }
            }
        )

        const emailResponse = await fetch('https://api.github.com/user/emails', {
            headers: {
                Authorization: `Bearer ${tokens.access_token}`,
                Accept: "application/vnd.github+json"
            }
        })

        const profile = await profileResponse.json()
        const emails = await emailResponse.json()

        const primaryEmail = emails.find(
            (item: { email: string, primary: boolean, verified: boolean }) => item.primary && item.verified
        )

        if (!primaryEmail) {
            throw new Error("No verify email found")
        }

        const gitHubUser = {
            githubId: String(profile.id),
            username: profile.name || profile.login,
            picture: profile.avatar_url,
            email: primaryEmail.email
        }

        const findAccount = await prisma.account.findFirst(
            {
                where: {
                    provider: 'github',
                    providerAccountId: gitHubUser.githubId
                },
                include: {
                    user: true
                }
            }
        )

        let user;

        if (findAccount) {
            user = findAccount.user

            if (mode === 'register') {

                const alreadyExist = await prisma.user.findFirst(
                    {
                        where: {
                            OR: [
                                { email: gitHubUser.email },
                                { username: gitHubUser.username }
                            ]
                        }
                    }
                )

                if (alreadyExist) {
                    return NextResponse.redirect(
                        new URL('/auth/register?error=account_already_exist', request.url)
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
                            { email: gitHubUser.email },
                            { username: gitHubUser.username }
                        ]
                    }
                }
            )

            if (alreadyExist) {
                return NextResponse.redirect(
                    new URL('/auth/register?error=account_already_exist', request.url)
                )
            }

            user = await prisma.user.create(
                {
                    data: {
                        email: gitHubUser.email,
                        username: gitHubUser.username,
                        verify: true,
                        account: {
                            create: {
                                provider: 'github',
                                providerAccountId: gitHubUser.githubId
                            }
                        }
                    }
                }
            )

        }

        const refreshToken = await createRefreshToken(user.id, user.role)

        const refreshHash = createHash('sha256').update(refreshToken).digest('hex')

        const session = await prisma.logout.create(
            {
                data: {
                    refreshHash,
                    ip,
                    userAgent,
                    userId: user.id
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
            maxAge: 7 * 24 * 60 * 1000,
            path: '/'
        })

        response.cookies.delete('github_auth_mode')
        response.cookies.delete('github_code_verifier')
        response.cookies.delete('github_oauth_state')

        return response

    }
    catch (err) {
        return NextResponse.json(
            { message: "Failed to exchange token" },
            { status: 500 }
        )
    }
}