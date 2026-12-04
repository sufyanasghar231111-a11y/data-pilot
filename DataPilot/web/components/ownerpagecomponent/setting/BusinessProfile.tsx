"use client"
import { useAppSelector } from "@/hooks/reduxHook"
import { RiBuilding2Fill } from "@remixicon/react"

export default function BusinessProfile() {
    const { settingCustomTab } = useAppSelector((state) => state.settingCustomTab)
    return (
        <>
            {
                settingCustomTab === 'Business Profile' && (
                    <div className="w-full">
                        <h2 className="text-lg font-semibold text-white">Business Profile</h2>
                        <p className="mt-1 mb-4 text-sm text-slate-400 border-b border-gray-700 pb-4">Manage your business information and public details.</p>
                        <div className="pb-7 pt-2 border-b border-gray-700 flex items-center justify-between px-3">
                            <div className="flex items-center gap-3">
                                <div className="w-18 h-18 rounded-md flex items-center justify-center bg-blue-500/10 text-blue-500">
                                    <RiBuilding2Fill />
                                </div>
                                <div>
                                    <h1 className="text-lg font-semibold">Business Logo</h1>
                                    <h1 className="text-xs text-gray-400 pt-1.5">Upload your business logo</h1>
                                </div>
                            </div>
                            <button className="px-3 py-1 bg-blue-500/10 text-blue-500 rounded-full text-xs">Upload</button>
                        </div>
                        <div className="pt-3 pb-4  px-2  border-b border-gray-700 ">
                            <div className="text-lg font-semibold">Basic Information</div>
                            <div className="flex items-center gap-2 pt-3">
                                <div className="w-[50%]">
                                    <label className="mb-1.5 block text-xs text-slate-200">Business Name</label>
                                    <input
                                        type="text"
                                        className="h-10 w-full rounded-lg border border-white/15 bg-[#111A33] px-3 text-sm font-medium text-white placeholder:text-slate-500 outline-none focus:border-blue-500"
                                    />
                                </div>
                                <div className="w-[50%]">
                                    <label className="mb-1.5 block text-xs text-slate-200">Industry</label>
                                    <input
                                        type="text"
                                        className="h-10 w-full rounded-lg border border-white/15 bg-[#111A33] px-3 text-sm font-medium text-white placeholder:text-slate-500 outline-none focus:border-blue-500"
                                    />
                                </div>
                            </div>
                            <div className="w-full pt-3">
                                <label className="mb-1.5 block text-xs text-slate-200">Business Description</label>
                                <input
                                    type="text"
                                    className="h-10 w-full rounded-lg border border-white/15 bg-[#111A33] px-3 text-sm font-medium text-white placeholder:text-slate-500 outline-none focus:border-blue-500"
                                />
                            </div>
                        </div>
                        <div className="pt-3 pb-6 my-2 border-b border-gray-700">
                            <div className="text-lg font-semibold">Contact Information</div>
                            <div className="w-full pt-3">
                                <label className="mb-1.5 block text-xs text-slate-200">Business Email</label>
                                <input
                                    type="text" placeholder="business@example.com"
                                    className="h-10 w-full rounded-lg border border-white/15 bg-[#111A33] px-3 text-sm font-medium text-white placeholder:text-slate-500 outline-none focus:border-blue-500"
                                />
                            </div>
                            <div className="w-full pt-3">
                                <label className="mb-1.5 block text-xs text-slate-200">Phone Number</label>
                                <input
                                    type="text" placeholder="+92 300 1234567"
                                    className="h-10 w-full rounded-lg border border-white/15 bg-[#111A33] px-3 text-sm font-medium text-white placeholder:text-slate-500 outline-none focus:border-blue-500"
                                />
                            </div>
                            <div className="w-full pt-3">
                                <label className="mb-1.5 block text-xs text-slate-200">Website</label>
                                <input
                                    type="text" placeholder="https://example.com"
                                    className="h-10 w-full rounded-lg border border-white/15 bg-[#111A33] px-3 text-sm font-medium text-white placeholder:text-slate-500 outline-none focus:border-blue-500"
                                />
                            </div>
                        </div>
                        <div className="pt-3 pb-4  px-2 ">
                            <div className="text-lg font-semibold">Business Address</div>
                            <div className="w-full pt-3">
                                <label className="mb-1.5 block text-xs text-slate-200">Street Address</label>
                                <input
                                    type="text" placeholder="Enter Street Address"
                                    className="h-10 w-full rounded-lg border border-white/15 bg-[#111A33] px-3 text-sm font-medium text-white placeholder:text-slate-500 outline-none focus:border-blue-500"
                                />
                            </div>
                            <div className="flex items-center gap-2 pt-3">
                                <div className="w-[50%]">
                                    <label className="mb-1.5 block text-xs text-slate-200">City</label>
                                    <input
                                        type="text" placeholder="City"
                                        className="h-10 w-full rounded-lg border border-white/15 bg-[#111A33] px-3 text-sm font-medium text-white placeholder:text-slate-500 outline-none focus:border-blue-500"
                                    />
                                </div>
                                <div className="w-[50%]">
                                    <label className="mb-1.5 block text-xs text-slate-200">Country</label>
                                    <input
                                        type="text" placeholder="Country"
                                        className="h-10 w-full rounded-lg border border-white/15 bg-[#111A33] px-3 text-sm font-medium text-white placeholder:text-slate-500 outline-none focus:border-blue-500"
                                    />
                                </div>
                            </div>
                            <div className="mt-4 flex justify-end">
                                <button className="flex items-center gap-2 bg-[#172554] hover:bg-[#1E3A8A] border border-[#1E40AF]/60 text-blue-100 px-4 py-2.5 rounded text-sm font-medium transition-all duration-200">
                                    <span>Save Changes</span>
                                </button>
                            </div>
                        </div>
                    </div>
                )
            }

        </>
    )
}