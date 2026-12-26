"use client"
import { useAuth } from "@/contexts/authContext";
import { useAppDispatch, useAppSelector } from "@/hooks/reduxHook";
import { recentActivityThunk } from "@/store/thunk/businessThunk";
import { TimeAgo } from "@/utils/Time";
import {
    RiArrowRightLongLine,
    RiPulseLine,
    RiFileChartLine,
    RiUserAddLine,
    RiTimeLine,
    RiCloseCircleLine,
    RiCheckboxCircleLine,
    RiLoader4Line,
    RiMoneyDollarCircleFill,
    RiTeamFill
} from "@remixicon/react";
import { useEffect } from "react";

export type Type = | 'pending' | 'failed' | 'process' | 'revenue' | 'businessMember' | 'complete' | 'team'

const recentType: Record<Type, {
    icon: React.ElementType,
    bg: string,
    label: string
}> = {
    pending: {
        icon: RiTimeLine,
        bg: "bg-amber-500/10 text-amber-500",
        label: "Pending"
    },
    failed: {
        icon: RiCloseCircleLine,
        bg: "bg-red-500/10 text-red-500",
        label: "Failed"
    },
    complete: {
        icon: RiCheckboxCircleLine,
        bg: "bg-emerald-500/10 text-emerald-500",
        label: "Completed"
    },
    process: {
        icon: RiLoader4Line,
        bg: "bg-blue-500/10 text-blue-500",
        label: "Processing"
    },
    revenue: {
        icon: RiMoneyDollarCircleFill,
        bg: "bg-green-500/10 text-green-500",
        label: "Revenue Report"
    },
    team: {
        icon: RiTeamFill,
        bg: "bg-amber-500/10 text-amber-500",
        label: "Team Report"
    },
    businessMember: {
        icon: RiUserAddLine,
        bg: "bg-cyan-500/10 text-cyan-500",
        label: "New Member"
    }
};
export default function RecentActivity() {
    const { recentActivity } = useAppSelector((state) => state.recentActivity)
    const { authReady } = useAuth()
    const dispatch = useAppDispatch()
    const { singleBusiness } = useAppSelector((state) => state.singleBusiness)
    useEffect(() => {
        if (!authReady || !singleBusiness) return
        dispatch(recentActivityThunk(singleBusiness.id))
    }, [authReady, dispatch, singleBusiness])
    const { user } = useAuth()

    return (
        <div className="w-[30%] card px-4 py-2 rounded-md">
            <div className="flex items-center justify-between pb-4 border-b border-[#26334B]">
                <div className="flex items-center gap-2">
                    <RiPulseLine size={19} className="text-blue-400" />
                    <h1 className="text-sm font-semibold">
                        Recent Activity
                    </h1>
                </div>

                <button className="flex items-center gap-1 text-blue-400 text-xs group">
                    View All
                    <RiArrowRightLongLine
                        size={16}
                        className="group-hover:translate-x-1 transition-transform"
                    />
                </button>
            </div>

            <div className="flex flex-col">
                {recentActivity?.recentActivity.slice(0, 5).map((activity, index) => {
                    const status = recentType[activity.types as 'complete']
                    const Icon = status.icon
                    return (
                        <div
                            key={index}
                            className="flex items-center gap-3 pt-1.5 pb-1 border-b border-[#26334B]/70 last:border-0"
                        >
                            <div className={`w-8 h-8 shrink-0 rounded-lg flex items-center justify-center ${status.bg}`}>
                                <Icon size={19} />
                            </div>

                            <div className="flex-1 min-w-0">
                                <h2 className="text-xs font-medium text-gray-200 truncate">
                                    {activity.name}
                                </h2>

                                <p className="text-[11px] text-gray-400 truncate">
                                    {status.label}
                                </p>
                            </div>

                            <span className="text-[10px] text-gray-500 whitespace-nowrap">
                                <TimeAgo time={activity.date} timeZone={user?.timeZone ?? 'Asia/Karachi'} dateFormat={user?.dateFormat ?? 'YYYY-MM-DD'} />
                            </span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
