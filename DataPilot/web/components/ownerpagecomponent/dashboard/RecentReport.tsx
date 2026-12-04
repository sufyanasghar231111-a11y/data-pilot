import {
    RiArrowRightLongLine,
    RiDownload2Line,
    RiFileChartLine,
    RiMore2Line
} from "@remixicon/react";

export default function RecentReport() {
    return (
        <div className="w-[40%] card rounded-lg overflow-hidden">
            <div className="flex items-center justify-between px-4 py-4">
                <div className="flex items-center gap-2.5">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500/10">
                        <RiFileChartLine size={18} className="text-blue-400" />
                    </div>
                    <h2 className="text-sm font-semibold text-gray-200">
                        Recent Reports
                    </h2>
                </div>

                <button className="group flex items-center gap-1 text-xs font-medium text-blue-400 transition-colors hover:text-blue-300">
                    View All
                    <RiArrowRightLongLine
                        size={16}
                        className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                </button>
            </div>

            <div className="grid w-full grid-cols-[2.5fr_0.8fr_1.5fr_0.8fr] items-center gap-2 border-y border-[#26334B] bg-[#151F35] px-4 py-3">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                    Report Name
                </div>
                <div className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                    Format
                </div>
                <div className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                    Generated
                </div>
                <div className="text-center text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                    Actions
                </div>
            </div>

            <div className="grid w-full grid-cols-[2.5fr_0.8fr_1.5fr_0.8fr] items-center gap-2 px-4 py-2 transition-colors hover:bg-[#151F35]/50 border-b border-[#26334B]">
                <div className="flex min-w-0 items-center gap-2">
                    <RiFileChartLine size={17} className="shrink-0 text-gray-500" />
                    <span className="truncate text-xs font-medium text-gray-200">
                        Sales Report
                    </span>
                </div>

                <div>
                    <span className="rounded-md border border-red-500/20 bg-red-500/10 px-2 py-1 text-[10px] font-semibold uppercase text-red-400">
                        PDF
                    </span>
                </div>

                <div className="text-xs text-gray-400">
                    Oct 31, 2026
                </div>

                <div className="flex items-center justify-center gap-1">
                    <button
                        title="Download report"
                        className="flex h-7 w-7 items-center justify-center rounded-md text-gray-400 transition-colors hover:bg-blue-500/10 hover:text-blue-400"
                    >
                        <RiDownload2Line size={16} />
                    </button>

                    <button
                        title="More options"
                        className="flex h-7 w-7 items-center justify-center rounded-md text-gray-400 transition-colors hover:bg-[#26334B] hover:text-gray-200"
                    >
                        <RiMore2Line size={17} />
                    </button>
                </div>
            </div>
        </div>
    );
}