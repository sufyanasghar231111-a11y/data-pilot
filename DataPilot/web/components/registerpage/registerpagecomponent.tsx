"use client"
import { useRegister } from "@/contexts/authContext"
import { RiArrowRightLongLine, RiEyeLine, RiEyeOffLine, RiGithubFill, RiGoogleFill, RiLockLine, RiMailLine, RiUserLine } from "@remixicon/react"
import Link from "next/link"
import icon from '@/assets/icon.png'
import Image from "next/image"
import { useState } from "react"

export default function RegisterPageComponent() {
    const { handleChangeRegister, registerInput, handleSubmit } = useRegister()
    const [hide, setHide] = useState(false)
    return (
        <div className="w-full min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 px-4 py-3">

            <div className="w-full max-w-md">

                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl shadow-slate-200/50 dark:shadow-black/40 p-5">

                    <div className="flex items-center justify-center mb-2">
                        <div className="w-11 h-11 rounded-xl flex items-center justify-center">
                            <Image
                                src={icon}
                                className="w-full h-full object-cover"
                                alt="flow-pilot logo"
                            />
                        </div>

                        <span className="font-bold text-xl tracking-tight text-slate-900 dark:text-white mt-1 ml-1">
                            DataPilot
                        </span>
                    </div>

                    <div className="w-full text-center mb-3">
                        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white mb-0.5">
                            Welcome back
                        </h1>

                        <p className="text-sm text-slate-500 dark:text-slate-400">
                            Sign in to your account to continue to FlowPilot.
                        </p>
                    </div>


                    <form
                        onSubmit={handleSubmit}
                        className="w-full flex flex-col gap-2.5">

                        <div>
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                                Username
                            </label>

                            <div className="flex items-center w-full h-11 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 focus-within:border-slate-900 dark:focus-within:border-slate-300">

                                <div className="pl-3 pr-2 text-slate-400">
                                    <RiUserLine className="w-[18px] h-[18px]" />
                                </div>

                                <input
                                    onChange={handleChangeRegister}
                                    name='username'
                                    type="username"
                                    value={registerInput.username}
                                    placeholder="Full Name"
                                    className="w-full h-full pr-3 text-sm text-slate-900 dark:text-slate-100 outline-none bg-transparent placeholder:text-slate-400"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                                Email address
                            </label>

                            <div className="flex items-center w-full h-11 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 focus-within:border-slate-900 dark:focus-within:border-slate-300">

                                <div className="pl-3 pr-2 text-slate-400">
                                    <RiMailLine className="w-[18px] h-[18px]" />
                                </div>

                                <input
                                    onChange={handleChangeRegister}
                                    name='email'
                                    type="email"
                                    value={registerInput.email}
                                    placeholder="your@company.com"
                                    className="w-full h-full pr-3 text-sm text-slate-900 dark:text-slate-100 outline-none bg-transparent placeholder:text-slate-400"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm mb-1 font-medium text-slate-700 dark:text-slate-300">
                                Password
                            </label>

                            <div className="flex items-center w-full h-11 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 focus-within:border-slate-900 dark:focus-within:border-slate-300">

                                <div className="pl-3 pr-2 text-slate-400">
                                    <RiLockLine className="w-[18px] h-[18px]" />
                                </div>

                                <input
                                    onChange={handleChangeRegister}
                                    value={registerInput.password}
                                    name='password'
                                    type={hide ? "text" : "password"}
                                    placeholder="Enter your password"
                                    className="w-full h-full text-sm text-slate-900 dark:text-slate-100 outline-none bg-transparent placeholder:text-slate-400"
                                />

                                <button
                                    type="button"
                                    onClick={() => setHide((v) => !v)}
                                    className="px-3 h-full text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                                    aria-label={
                                        hide
                                            ? "Hide password"
                                            : "Show password"
                                    }
                                >
                                    {hide ? (
                                        <RiEyeOffLine className="w-[18px] h-[18px]" />
                                    ) : (
                                        <RiEyeLine className="w-[18px] h-[18px]" />
                                    )}
                                </button>

                            </div>
                        </div>

                        <div className="flex items-center justify-end">
                            <Link
                                href=""
                                className="text-sm font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
                            >
                                Forgot password?
                            </Link>
                        </div>

                        <button
                            type="submit"
                            className="w-full h-11 rounded-lg group bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium flex items-center justify-center gap-2"
                        >
                            Create Account

                            <RiArrowRightLongLine className="w-5 h-5 group-hover:translate-x-1 transition-all duration-300" />
                        </button>

                    </form>

                    <div className="flex items-center w-full pt-3 gap-3">

                        <div className="h-px flex-1 bg-slate-200 dark:bg-slate-700" />

                        <span className="text-xs font-medium text-slate-400">
                            or continue with
                        </span>

                        <div className="h-px flex-1 bg-slate-200 dark:bg-slate-700" />

                    </div>

                    <div className="flex items-center w-full pt-3 gap-3">

                        <button onClick={() => {
                            // eslint-disable-next-line @next/next/no-location-assign-relative-destination
                            window.location.href = '/api/auth/google?mode=register'
                        }}
                            className="flex items-center justify-center gap-2 w-1/2 h-11 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-200"
                        >
                            <RiGoogleFill className="w-[18px] h-[18px] text-[#4285F4]" />
                            Google
                        </button>

                        <button
                            onClick={() => {
                                window.location.href = '/api/auth/github?mode=register'
                            }}
                            className="flex items-center justify-center gap-2 w-1/2 h-11 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-200"
                        >
                            <RiGithubFill className="w-[18px] h-[18px] text-black dark:text-white" />
                            GitHub
                        </button>

                    </div>

                    <p className="pt-3 text-sm text-center text-slate-500 dark:text-slate-400">
                        Already have an account?{" "}

                        <Link
                            href="/auth/login"
                            className="text-blue-600 dark:text-blue-400 font-medium hover:text-blue-700 dark:hover:text-blue-300"
                        >
                            Sign in
                        </Link>
                    </p>

                </div>

                <p className="text-center text-xs text-slate-400 dark:text-slate-500 mt-2">
                    © 2026 DataPilot. All rights reserved.
                </p>

            </div>
        </div >
    )
}