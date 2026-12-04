"use client"
import { RiAddLine } from "@remixicon/react"
import { setBusinessCreateModal } from "@/store/slice/businessSlice"
import { useAppDispatch } from "@/hooks/reduxHook"
export default function CreateBusiness() {
    const dispatch = useAppDispatch()
    return (
        <button onClick={() => { dispatch(setBusinessCreateModal(true)) }} className="flex items-center gap-2 bg-[#172554] hover:bg-[#1E3A8A] border border-[#1E40AF]/60 text-blue-100 px-4 py-2.5 rounded text-sm font-medium transition-all duration-200">
            <RiAddLine className="w-5.5 h-5.5" />
            <span>Create Business</span>
        </button>
    )
}