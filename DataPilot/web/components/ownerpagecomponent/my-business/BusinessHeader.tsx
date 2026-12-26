"use client"
import { useAppDispatch } from "@/hooks/reduxHook"
import { setUpdateBusinessModal } from "@/store/slice/businessSlice"
import { RiEdit2Line } from "@remixicon/react"

export default function BusinessHeader() {
    const dispatch = useAppDispatch()
    return (
        <div className="pt-20 px-4">
            <div className=" flex items-center justify-between">
                <div>
                    <h1 className="text-xl font-semibold">My Businesses</h1>
                    <h1 className="text-sm text-gray-400">Manage your business, team and resources</h1>
                </div>
                <button onClick={() => {
                    dispatch(setUpdateBusinessModal(true))
                }} className="flex items-center gap-2 bg-[#172554] hover:bg-[#1E3A8A] border border-[#1E40AF]/60 text-blue-100 px-4 py-2.5 rounded text-sm font-medium transition-all duration-200">
                    <RiEdit2Line className="w-5.5 h-5.5" />
                    <span>Update Business</span>
                </button>

            </div>
        </div>
    )
}