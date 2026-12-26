import { formatConfig, GetReport, statusConfig } from "@/types/reportType";
import { reportTypeStyle } from "../analystComponent/singlebusiness/reports/AllReportDetail";
import { RiDownload2Line, RiMore2Fill } from "@remixicon/react";

export default function ReportSearchResult({ elem, selected }: { elem: GetReport, selected: string }) {
    const type = reportTypeStyle[elem.reportType]
    const Icon = type.icon
    const format = formatConfig[elem.format]
    const status = statusConfig[elem.status]
    return (
        <div
            className={`group flex items-center justify-between gap-4 p-4 rounded-xl
    ${elem.id === selected
                    ? 'bg-[#192641] border-[#52698D]'
                    : 'bg-[#111C33] border-[#26334B]/70 hover:bg-[#172440] hover:border-[#344766]'
                }
    border transition-all duration-300`}
        >
            <div className="flex items-center gap-3 min-w-0">

                <div className={`w-11 h-11 shrink-0 rounded-xl border border-white/5 ${type.color} flex items-center justify-center`}>
                    <Icon className="text-xl" />
                </div>

                <div className="flex flex-col gap-1 min-w-0">
                    <h1 className="text-sm font-semibold text-slate-200 group-hover:text-white transition-colors truncate">
                        {elem.reportName}
                    </h1>

                    <div className="flex items-center gap-2 text-[11px] text-slate-500">
                        <span>
                            {elem.reportSize >= 1024 * 1024
                                ? `${(elem.reportSize / (1024 * 1024)).toFixed(2)} MB`
                                : `${(elem.reportSize / 1024).toFixed(2)} KB`}
                        </span>
                        <span className="w-1 h-1 rounded-full bg-slate-600" />
                        <span>Generated Report</span>
                    </div>
                </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">

                <div className={`hidden sm:flex h-8 px-3 ${format.badge} items-center justify-center gap-1.5 rounded-lg  border`}>
                    <span className="text-[11px] font-semibold ">{elem.format}</span>
                </div>
                <div className={`hidden sm:flex h-8 px-3 ${status.badge} items-center justify-center gap-1.5 rounded-lg  border`}>
                    <span className="text-[11px] font-semibold ">{elem.status}</span>
                </div>

                <div className="flex h-8 px-3 items-center justify-center gap-2 rounded-lg bg-gray-500/[0.07] border border-gray-500/15 text-gray-400 cursor-pointer">
                    <RiDownload2Line size={20} />
                </div>

                <span className="mx-1 h-6 w-px bg-[#26334B]" />

                <button className="w-9 h-9 flex items-center justify-center rounded-full bg-[#192641] border border-[#263B5B] text-slate-400 hover:text-white hover:bg-[#263B5B] transition-all duration-200">
                    <RiMore2Fill size={19} />
                </button>

            </div>

        </div>
    )
}