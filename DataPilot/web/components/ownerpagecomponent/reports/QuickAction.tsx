import {
    RiFlashlightFill,
    RiBarChartFill,
    RiBox3Fill,
    RiPieChart2Fill,
    RiStackFill,
    RiArrowRightLine,
} from "@remixicon/react";

const reports = [
    {
        label: "Sales Performance",
        icon: RiBarChartFill,
        color: "text-purple-400",
    },
    {
        label: "Top Products",
        icon: RiBox3Fill,
        color: "text-orange-400",
    },
    {
        label: "Category Analysis",
        icon: RiPieChart2Fill,
        color: "text-amber-400",
    },
    {
        label: "Business Summary",
        icon: RiStackFill,
        color: "text-sky-400",
    },
];

export default function QuickAction() {
    return (
        <div className="w-[31%] card px-3 py-2 rounded-md">
            <div className="flex items-center gap-2">
                <RiFlashlightFill size={22} className="text-blue-500" />
                <h1 className="text-sm font-semibold">Quick Reports</h1>
            </div>
            <p className="text-xs opacity-60 mt-1 mb-3">
                Get instant insights with pre-built reports.
            </p>

            <div className="flex flex-col gap-2">
                {reports.map(({ label, icon: Icon, color }) => (
                    <button
                        key={label}
                        type="button"
                        className="group flex w-full items-center gap-4 rounded-lg border border-white/10 bg-white/5 px-3 py-2.5 text-left transition hover:border-white/20 hover:bg-white/10"
                    >
                        <Icon size={20} className={`shrink-0 ${color}`} />
                        <span className="flex-1 text-xs font-medium truncate">
                            {label}
                        </span>
                        <RiArrowRightLine
                            size={16}
                            className="opacity-70 transition-transform group-hover:translate-x-0.5"
                        />
                    </button>
                ))}
            </div>
        </div>
    )
}