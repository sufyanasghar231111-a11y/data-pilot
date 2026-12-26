"use client"
import { useAppDispatch, useAppSelector } from "@/hooks/reduxHook";
import { setOpenModal } from "@/store/slice/ReportSlice";
import { RiFolderChartLine } from "@remixicon/react";

export default function ReportHeader() {
    const dispatch = useAppDispatch()
    const { quickLoader, revenueLoader } = useAppSelector((state) => state.quickLoader)
    return (
        <div className="pt-20 px-4 flex items-center justify-between ">
            <div>
                <h1 className="text-xl font-semibold">Reports</h1>
                <h1 className="text-sm text-gray-400">Generate and manage your business reports and insights.</h1>
            </div>
            <button disabled={quickLoader || revenueLoader} onClick={() => {
                dispatch(setOpenModal(true))
            }} className="flex items-center gap-2 bg-[#172554] hover:bg-[#1E3A8A] border border-[#1E40AF]/60 text-blue-100 px-4 py-2.5 rounded text-sm font-medium transition-all duration-200">
                <RiFolderChartLine className="w-5.5 h-5.5" />
                <span>Generate New  Report</span>
            </button>

        </div>
    )
}