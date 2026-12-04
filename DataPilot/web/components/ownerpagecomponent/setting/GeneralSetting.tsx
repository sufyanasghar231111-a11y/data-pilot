"use client"
import { useAppSelector } from "@/hooks/reduxHook"
import { RiEdit2Line } from "@remixicon/react"

export default function GeneralSetting() {
    const { settingCustomTab } = useAppSelector((state) => state.settingCustomTab)
    return (
        <>
            {
                settingCustomTab === 'General' && (
                    <div className="w-full">
                        <h2 className="text-lg font-semibold text-white">General Information</h2>
                        <p className="mt-1 mb-4 text-sm text-slate-400">Basic information about your business</p>

                        <div className="space-y-4">
                            <div className="mb-5">
                                <label className="mb-1.5 block text-sm text-slate-200">Business Name</label>
                                <input
                                    type="text"
                                    className="h-12 w-full rounded-lg border border-white/15 bg-[#111A33] px-3 text-sm font-medium text-white placeholder:text-slate-500 outline-none focus:border-blue-500"
                                />
                            </div>

                            <div className="mb-5">
                                <label className="mb-1.5 block text-sm text-slate-200">Industry</label>
                                <input
                                    type="text"
                                    className="h-12 w-full rounded-lg border border-white/15 bg-[#111A33] px-3 text-sm font-medium text-white placeholder:text-slate-500 outline-none focus:border-blue-500"
                                />
                            </div>

                            <div className="mb-5">
                                <label className="mb-1.5 block text-sm text-slate-200">Description</label>
                                <input
                                    type="text"
                                    placeholder="Business description..."
                                    className="h-12 w-full rounded-lg border border-white/15 bg-[#111A33] px-3 text-sm text-white placeholder:text-slate-400 outline-none focus:border-blue-500"
                                />
                            </div>
                        </div>

                        <div className="mt-4 flex justify-end">
                            <button className="flex items-center gap-2 bg-[#172554] hover:bg-[#1E3A8A] border border-[#1E40AF]/60 text-blue-100 px-4 py-2.5 rounded text-sm font-medium transition-all duration-200">
                                <span>Save Change</span>
                            </button>
                        </div>
                    </div>
                )
            }
        </>
    )
}