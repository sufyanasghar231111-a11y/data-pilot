"use client"
import { useAppDispatch } from "@/hooks/reduxHook";
import { setBusinessCreateModal } from "@/store/slice/businessSlice";
import { RiAddLine } from "@remixicon/react";

export default function BusinessHeader() {
    const dispatch = useAppDispatch()
    return (
        <div className="pt-20 px-5">
            <div className=" flex items-center justify-between">
                <div>
                    <h1 className="text-xl font-semibold">All Businesses</h1>
                    <h1 className="text-sm text-gray-400">Manage, view and control all businesses under your account.</h1>
                </div>
                <button onClick={() => { dispatch(setBusinessCreateModal(true)) }} className="flex items-center gap-2 bg-[#172554] hover:bg-[#1E3A8A] border border-[#1E40AF]/60 text-blue-100 px-4 py-2.5 rounded text-sm font-medium transition-all duration-200">
                    <RiAddLine className="w-5.5 h-5.5" />
                    <span>Create Business</span>
                </button>
            </div>
        </div>
    )
}