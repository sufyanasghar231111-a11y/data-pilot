import { RiArrowRightLongLine, RiFileListLine, RiMoreLine, RiTeamLine } from "@remixicon/react";

export default function RecentAnalyticReport() {
    return (
        <div className="w-[60%] card  rounded-md">
            <div className="flex items-center px-3 py-2 justify-between pb-3">
                <div className="flex items-center gap-3">
                    <RiFileListLine size={20} className=" text-purple-500" />
                    <h1 className="text-sm font-semibold">Revenue Overview</h1>
                </div>
                <div className="flex items-center gap-2 text-blue-500 group">
                    <h1 className="text-sm">View All</h1>
                    <RiArrowRightLongLine size={20} className="group-hover:translate-x-1 transition-all duration-300" />
                </div>
            </div>
            <div className="w-full grid grid-cols-[2.5fr_1fr_2fr_1fr_1fr] items-center gap-4 px-4 py-3 mb-1 bg-blue-500/10 border border-[#26334B]">

                <div className="text-xs font-semibold text-gray-400">
                    Recent Name
                </div>

                <div className="text-xs font-semibold text-gray-400">
                    Business
                </div>

                <div className="text-xs font-semibold text-gray-400">
                    Generated At
                </div>

                <div className="text-xs font-semibold text-gray-400">
                    Format
                </div>

                <div className="text-xs font-semibold text-gray-400 text-right">
                    Actions
                </div>

            </div>
            <div className="w-full grid grid-cols-[2.5fr_1fr_2fr_1fr_1fr] items-center gap-4 px-4 py-1 border-b border-[#26334B] hover:bg-[#17233B]/50 transition-colors">

                <div className="flex items-center gap-3 min-w-0">
                    <div className="flex items-center justify-center w-9 h-9 shrink-0 rounded-lg bg-purple-500/10 text-purple-400">
                        <RiTeamLine size={18} />
                    </div>
                    <span className="text-sm font-medium text-gray-200 truncate">
                        TechCorp
                    </span>
                </div>

                <div className="text-sm text-gray-300 truncate">
                    TechCorp
                </div>

                <div className="text-sm text-gray-400">
                    Oct 10, 2023
                </div>

                <div>
                    <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-emerald-500/10 text-emerald-400 text-xs font-medium border border-emerald-500/20">
                        CSV
                    </span>
                </div>

                <div className="flex justify-end">
                    <button className="flex items-center justify-center w-8 h-8 rounded-md text-gray-400 hover:text-white hover:bg-[#26334B] transition-colors">
                        <RiMoreLine size={20} />
                    </button>
                </div>

            </div>
            <div className="w-full grid grid-cols-[2.5fr_1fr_2fr_1fr_1fr] items-center gap-4 px-4 py-1 border-b border-[#26334B] hover:bg-[#17233B]/50 transition-colors">

                <div className="flex items-center gap-3 min-w-0">
                    <div className="flex items-center justify-center w-9 h-9 shrink-0 rounded-lg bg-purple-500/10 text-purple-400">
                        <RiTeamLine size={18} />
                    </div>
                    <span className="text-sm font-medium text-gray-200 truncate">
                        TechCorp
                    </span>
                </div>

                <div className="text-sm text-gray-300 truncate">
                    TechCorp
                </div>

                <div className="text-sm text-gray-400">
                    Oct 10, 2023
                </div>

                <div>
                    <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-emerald-500/10 text-emerald-400 text-xs font-medium border border-emerald-500/20">
                        CSV
                    </span>
                </div>

                <div className="flex justify-end">
                    <button className="flex items-center justify-center w-8 h-8 rounded-md text-gray-400 hover:text-white hover:bg-[#26334B] transition-colors">
                        <RiMoreLine size={20} />
                    </button>
                </div>

            </div>
            <div className="w-full grid grid-cols-[2.5fr_1fr_2fr_1fr_1fr] items-center gap-4 px-4 py-1 border-b border-[#26334B] hover:bg-[#17233B]/50 transition-colors">

                <div className="flex items-center gap-3 min-w-0">
                    <div className="flex items-center justify-center w-9 h-9 shrink-0 rounded-lg bg-purple-500/10 text-purple-400">
                        <RiTeamLine size={18} />
                    </div>
                    <span className="text-sm font-medium text-gray-200 truncate">
                        TechCorp
                    </span>
                </div>

                <div className="text-sm text-gray-300 truncate">
                    TechCorp
                </div>

                <div className="text-sm text-gray-400">
                    Oct 10, 2023
                </div>

                <div>
                    <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-emerald-500/10 text-emerald-400 text-xs font-medium border border-emerald-500/20">
                        CSV
                    </span>
                </div>

                <div className="flex justify-end">
                    <button className="flex items-center justify-center w-8 h-8 rounded-md text-gray-400 hover:text-white hover:bg-[#26334B] transition-colors">
                        <RiMoreLine size={20} />
                    </button>
                </div>

            </div>
            <div className="w-full grid grid-cols-[2.5fr_1fr_2fr_1fr_1fr] items-center gap-4 px-4 py-1 border-b border-[#26334B] hover:bg-[#17233B]/50 transition-colors">

                <div className="flex items-center gap-3 min-w-0">
                    <div className="flex items-center justify-center w-9 h-9 shrink-0 rounded-lg bg-purple-500/10 text-purple-400">
                        <RiTeamLine size={18} />
                    </div>
                    <span className="text-sm font-medium text-gray-200 truncate">
                        TechCorp
                    </span>
                </div>

                <div className="text-sm text-gray-300 truncate">
                    TechCorp
                </div>

                <div className="text-sm text-gray-400">
                    Oct 10, 2023
                </div>

                <div>
                    <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-emerald-500/10 text-emerald-400 text-xs font-medium border border-emerald-500/20">
                        CSV
                    </span>
                </div>

                <div className="flex justify-end">
                    <button className="flex items-center justify-center w-8 h-8 rounded-md text-gray-400 hover:text-white hover:bg-[#26334B] transition-colors">
                        <RiMoreLine size={20} />
                    </button>
                </div>

            </div>
        </div>
    )
}