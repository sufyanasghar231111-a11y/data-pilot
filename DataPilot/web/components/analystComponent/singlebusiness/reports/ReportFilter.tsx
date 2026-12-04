import { RiArrowDownSLine, RiRefreshLine, RiSearch2Line } from "@remixicon/react";

export default function ReportFilter() {
    return (
        <div className="w-full px-4 py-1 flex items-center gap-3">
            <div className="flex-1 min-w-0 px-3 py-2.5 rounded-md flex items-center gap-3 bg-[#111A34] border border-[#26334B] text-sm">
                <RiSearch2Line size={18} className="text-gray-400 shrink-0" />
                <input
                    type="text"
                    placeholder="Search datasets..."
                    className="w-full bg-transparent outline-none text-gray-200 placeholder:text-gray-500"
                />
            </div>

            <button className="min-w-[145px] px-3 py-2.5 rounded-md flex items-center justify-between gap-3 bg-[#111A34] border border-[#26334B] text-[13px] text-gray-300 hover:border-blue-500/50 transition">
                <span>All Format</span>
                <RiArrowDownSLine size={17} className="text-gray-400" />
            </button>

            <button className="min-w-[145px] px-3 py-2.5 rounded-md flex items-center justify-between gap-3 bg-[#111A34] border border-[#26334B] text-[13px] text-gray-300 hover:border-blue-500/50 transition">
                <span>All Report Types</span>
                <RiArrowDownSLine size={17} className="text-gray-400" />
            </button>

            <button className="px-5 py-2.5 rounded-md flex items-center justify-center gap-3 bg-[#111A34] border border-[#26334B] text-[13px] text-gray-300 hover:bg-[#192541] hover:text-blue-400 transition">
                <RiRefreshLine size={17} />
                <span>Reload</span>
            </button>
        </div>
    )
}