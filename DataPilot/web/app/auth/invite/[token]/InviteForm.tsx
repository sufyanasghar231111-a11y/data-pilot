"use client"
import { useAnalyst } from "@/contexts/AnalystContext"
import { useAuth } from "@/contexts/authContext"
import { setAccessToken } from "@/libs/tokenGeneration"
import { registerAnalystApi } from "@/services/frontend/ownerApi"
import { tryCatch } from "@/utils/tryCatch"
import { useParams } from "next/navigation"
import { useRouter } from "next/navigation"
import icon from '@/assets/icon.png'
import Image from "next/image"
import { RiArrowRightLongLine, RiEyeLine, RiEyeOffLine, RiLockLine, RiMailCheckLine, RiMailLine, RiShieldCheckLine, RiTimeLine, RiUserAddLine, RiUserLine } from "@remixicon/react"
import { useState } from "react"

export default function InviteForm() {
    const { handleAnalyst, registerAnalyst } = useAnalyst()

    const router = useRouter()
    const { setUser } = useAuth()
    const { token } = useParams()
    const [hide, setHide] = useState(false)
    const [invitedEmail, setInvitedEmail] = useState("");

    async function RegisterAnalyst(e: { preventDefault: () => void }) {
        e.preventDefault()
        const [res, error] = await tryCatch(registerAnalystApi(String(token), {
            username: registerAnalyst.username,
            email: registerAnalyst.email,
            password: registerAnalyst.password
        }))

        if (!res?.data.accessToken) {
            setAccessToken(null)
        }

        if (error) {
            console.log(error);
            return
        }
        setAccessToken(res?.data.accessToken)
        setUser(res?.data.user)

        if (res?.data.user) {
            router.push('/dashboard')
        }
    }


    return (
        <div className="w-full min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 px-4 py-6">

            <div className="w-120">

                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl shadow-slate-200/50 dark:shadow-black/40 p-5">

                    <div className="flex items-center justify-center mb-3">
                        <div className="w-9 h-9 rounded-lg">
                            <Image
                                src={icon}
                                className="w-full h-full object-cover"
                                alt="DataPilot logo"
                            />
                        </div>

                        <span className="font-bold text-xl text-slate-900 dark:text-white ml-1 mt-1">
                            DataPilot
                        </span>
                    </div>

                    <div className="text-center mb-4 pt-2">

                        <h1 className="text-xl font-bold text-slate-900 dark:text-white">
                            Analyst Registration
                        </h1>

                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                            Complete your account setup to join DataPilot.
                        </p>

                    </div>

                    <div className="rounded-lg border border-blue-200 dark:border-blue-500/20 bg-blue-50/70 dark:bg-blue-500/5 p-2.5 mb-3">

                        <div className="flex items-center gap-2 mb-2">
                            <RiMailCheckLine className="text-blue-600 dark:text-blue-400 w-4 h-4" />

                            <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                                Invitation Details
                            </span>
                        </div>

                        <div className="flex justify-between items-center text-xs mb-1.5">
                            <span className="text-slate-500 dark:text-slate-400">
                                Invited Email
                            </span>

                            <span className="font-medium text-slate-800 dark:text-slate-200">
                                {invitedEmail}
                            </span>
                        </div>

                        <div className="flex justify-between items-center text-xs">
                            <span className="text-slate-500 dark:text-slate-400">
                                Invited Role
                            </span>

                            <span className="px-2 py-0.5 rounded-md bg-blue-100 dark:bg-blue-500/15 text-blue-700 dark:text-blue-400 text-[11px] font-semibold">
                                Analyst
                            </span>
                        </div>

                    </div>

                    <div className="flex items-center gap-2 rounded-lg bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/20 p-2.5 mb-3">

                        <RiTimeLine className="w-4 h-4 shrink-0 text-amber-600 dark:text-amber-400" />

                        <p className="text-xs text-amber-800 dark:text-amber-400">
                            Invitation expires within <span className="font-semibold">24 hours.</span>
                        </p>

                    </div>

                    <form
                        onSubmit={RegisterAnalyst}
                        className="w-full flex flex-col gap-3"
                    >

                        <div>
                            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                                Username
                            </label>

                            <div className="flex items-center w-full h-10 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 focus-within:border-blue-500">

                                <div className="pl-3 pr-2 text-slate-400">
                                    <RiUserLine className="w-4 h-4" />
                                </div>

                                <input
                                    onChange={handleAnalyst}
                                    name="username"
                                    type="text"
                                    value={registerAnalyst.username}
                                    placeholder="Enter your full name"
                                    required
                                    className="w-full h-full pr-3 text-sm text-slate-900 dark:text-slate-100 outline-none bg-transparent placeholder:text-slate-400"
                                />

                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                                Email Address
                            </label>

                            <div className="flex items-center w-full h-10 rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-100 dark:bg-slate-800/70">

                                <div className="pl-3 pr-2 text-slate-400">
                                    <RiMailLine className="w-4 h-4" />
                                </div>

                                <input
                                    type="email"
                                    value={registerAnalyst.email}
                                    name='email'
                                    onChange={handleAnalyst}
                                    className="w-full h-full pr-3 text-sm text-slate-500 dark:text-slate-400 outline-none bg-transparent"
                                />

                                <RiLockLine className="w-4 h-4 text-slate-400 mr-3 shrink-0" />

                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                                Create Password
                            </label>

                            <div className="flex items-center w-full h-10 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 focus-within:border-blue-500">

                                <div className="pl-3 pr-2 text-slate-400">
                                    <RiLockLine className="w-4 h-4" />
                                </div>

                                <input
                                    onChange={handleAnalyst}
                                    value={registerAnalyst.password}
                                    name="password"
                                    type={hide ? "text" : "password"}
                                    placeholder="Create a password"
                                    required
                                    minLength={8}
                                    className="w-full h-full text-sm text-slate-900 dark:text-slate-100 outline-none bg-transparent placeholder:text-slate-400"
                                />

                                <button
                                    type="button"
                                    onClick={() => setHide(v => !v)}
                                    className="px-3 h-full text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                                >
                                    {hide
                                        ? <RiEyeOffLine className="w-4 h-4" />
                                        : <RiEyeLine className="w-4 h-4" />
                                    }
                                </button>

                            </div>

                            <p className="text-[11px] text-slate-400 mt-1">
                                Minimum 8 characters.
                            </p>
                        </div>

                        <button
                            type="submit"
                            className="w-full h-10 rounded-lg group bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium flex items-center justify-center gap-2 transition mt-1"
                        >
                            Complete Registration

                            <RiArrowRightLongLine className="w-5 h-5 group-hover:translate-x-1 transition-all duration-300" />
                        </button>

                    </form>

                    <div className="flex items-center justify-center gap-1.5 mt-3 text-[11px] text-slate-400">
                        <RiShieldCheckLine className="w-3.5 h-3.5" />
                        Secure registration by DataPilot
                    </div>

                </div>

                <p className="text-center text-[11px] text-slate-400 dark:text-slate-500 mt-2">
                    © 2026 DataPilot. All rights reserved.
                </p>

            </div>
        </div>
    )
}