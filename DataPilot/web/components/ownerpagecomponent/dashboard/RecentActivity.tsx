
import {
    RiArrowRightLongLine,
    RiDatabase2Fill,
    RiPulseLine,
    RiFileChartLine,
    RiUserAddLine,
    RiRefreshLine
} from "@remixicon/react";

const activities = [
    {
        title: "New Dataset Uploaded",
        detail: "Sales_Data.csv",
        time: "2 hours ago",
        icon: RiDatabase2Fill,
        color: "bg-blue-500/15 text-blue-400",
    },
    {
        title: "Report Generated",
        detail: "Monthly Sales Report",
        time: "4 hours ago",
        icon: RiFileChartLine,
        color: "bg-purple-500/15 text-purple-400",
    },
    {
        title: "New Analyst Added",
        detail: "Alex joined your team",
        time: "Yesterday",
        icon: RiUserAddLine,
        color: "bg-emerald-500/15 text-emerald-400",
    },
    {
        title: "Dataset Processing",
        detail: "Customer_Data.csv",
        time: "Yesterday",
        icon: RiRefreshLine,
        color: "bg-amber-500/15 text-amber-400",
    },
];

export default function RecentActivity() {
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
                {activities.map((activity, index) => {
                    const Icon = activity.icon;

                    return (
                        <div
                            key={index}
                            className="flex items-center gap-3 py-1.5 border-b border-[#26334B]/70 last:border-0"
                        >
                            <div className={`w-8 h-8 shrink-0 rounded-lg flex items-center justify-center ${activity.color}`}>
                                <Icon size={19} />
                            </div>

                            <div className="flex-1 min-w-0">
                                <h2 className="text-xs font-medium text-gray-200 truncate">
                                    {activity.title}
                                </h2>

                                <p className="text-[11px] text-gray-400 truncate mt-1">
                                    {activity.detail}
                                </p>
                            </div>

                            <span className="text-[10px] text-gray-500 whitespace-nowrap">
                                {activity.time}
                            </span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
