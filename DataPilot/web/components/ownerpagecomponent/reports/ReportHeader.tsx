import { RiBardLine } from "@remixicon/react";

export default function ReportHeader() {
    return (
        <div className="pt-20 px-4 flex items-center justify-between ">
            <div>
                <h1 className="text-xl font-semibold">Reports</h1>
                <h1 className="text-sm text-gray-400">Generate and manage your business reports and insights.</h1>
            </div>
            <button className="flex items-center gap-2 bg-[#172554] hover:bg-[#1E3A8A] border border-[#1E40AF]/60 text-blue-100 px-4 py-2.5 rounded text-sm font-medium transition-all duration-200">
                <RiBardLine className="w-5.5 h-5.5" />
                <span>Generate New  Report</span>
            </button>

        </div>
    )
}