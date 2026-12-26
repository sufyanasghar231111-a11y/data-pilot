"use client"
import { useAuth } from "@/contexts/authContext";
import { useAppSelector } from "@/hooks/reduxHook";
import { TimeAgo } from "@/utils/Time";
import {
    RiArrowRightLongLine,
    RiCheckboxCircleLine,
    RiCloseCircleLine,
    RiDownload2Line,
    RiFileChartLine,
    RiMore2Line
} from "@remixicon/react";

type Type = | 'GENERATING' | 'COMPLETED' | 'FAILED'

const recentType: Record<Type, {
    icon: React.ElementType,
    bg: string,
    label: string
}> = {
    FAILED: {
        icon: RiCloseCircleLine,
        bg: "bg-red-500/10 text-red-500",
        label: "Failed Report"
    },
    COMPLETED: {
        icon: RiCheckboxCircleLine,
        bg: "bg-emerald-500/10 text-emerald-500",
        label: "Complete Report"
    },
    GENERATING: {
        icon: RiFileChartLine,
        bg: "bg-violet-500/10 text-violet-500",
        label: "Report Generated"
    },
};

export default function RecentReport() {
    const { recentActivity } = useAppSelector((state) => state.recentActivity)
    const { user } = useAuth()
    return (
        <div className="w-[40%] card rounded-lg overflow-hidden">
            <div className="flex items-center justify-between px-4 py-2">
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

            <div className="grid w-full grid-cols-[2.5fr_0.8fr_1.5fr_0.8fr] items-center gap-2 border-y border-[#26334B] bg-[#151F35] px-4 py-2">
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
            {
                recentActivity?.recentReport.slice(0, 4).map((elem) => {
                    const status = recentType[elem.status as 'COMPLETED']
                    const Icon = status.icon
                    return <div key={elem.id} className="grid w-full grid-cols-[2.5fr_0.8fr_1.5fr_0.8fr] items-center gap-2 px-4 py-1.5 transition-colors hover:bg-[#151F35]/50 border-b border-[#26334B]">
                        <div className="flex min-w-0 items-center gap-2">
                            <div className={`w-8 h-8 rounded-md ${status.bg} flex items-center justify-center`}>
                                <Icon size={17} className="shrink-0" />
                            </div>
                            <span className="truncate text-xs font-medium text-gray-200">
                                {elem.reportName}
                            </span>
                        </div>
                        <div>
                            <span className={`rounded-md border ${elem.format === 'CSV' && 'border-blue-500/20 bg-blue-500/10 text-blue-400'} ${elem.format === 'PDF' && 'border-amber-500/20 bg-amber-500/10 text-amber-400'} px-2 py-1 text-[10px] font-semibold uppercase`}>
                                {elem.format}
                            </span>
                        </div>
                        <div className="text-xs text-gray-400">
                            <TimeAgo time={elem.createdAt} timeZone={user?.timeZone ?? 'Asia/Karachi'} dateFormat={user?.dateFormat ?? 'YYYY-MM-DD'} />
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
                })
            }
        </div>
    );
}