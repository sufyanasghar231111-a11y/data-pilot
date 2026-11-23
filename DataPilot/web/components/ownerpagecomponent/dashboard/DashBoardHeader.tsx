"use client"
import { useAppSelector } from "@/hooks/reduxHook"
import { RiAddLine } from "@remixicon/react"

export default function DashBoardHeader() {
    const { singleBusiness } = useAppSelector((state) => state.singleBusiness)
    
    return (
        <div className="pt-20 px-4">
            <div className=" flex items-center justify-between">
                <div>
                    <div className="flex items-center gap-4">
                        <h1 className="text-2xl font-semibold">{singleBusiness?.name}</h1>
                        <button className={`px-3 py-0.5 rounded-full text-[10px] ${singleBusiness?.status === 'ACTIVE' && 'bg-green-500/10 text-green-400'} ${singleBusiness?.status === 'INACTIVE' && 'bg-gray-500/10 text-gray-400'} ${singleBusiness?.status === 'SUSPENDED' && 'bg-amber-500/10 text-amber-400'}`}>{singleBusiness?.status}</button>
                    </div>
                    <h1 className="text-sm text-gray-400">Business analytics and insights dashboard</h1>
                </div>
                <button className="flex items-center gap-2 bg-[#172554] hover:bg-[#1E3A8A] border border-[#1E40AF]/60 text-blue-100 px-4 py-2.5 rounded text-sm font-medium transition-all duration-200">
                    <RiAddLine className="w-5.5 h-5.5" />
                    <span>Create Business</span>
                </button>
            </div>
        </div>
    )
}