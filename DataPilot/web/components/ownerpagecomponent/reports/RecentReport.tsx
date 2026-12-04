import {
    RiFileList3Line,
    RiArrowRightLine,
    RiBarChartFill,
    RiMoneyDollarCircleFill,
    RiTeamFill,
    RiDownloadLine,
    RiMoreFill,
    RiArrowRightLongLine,
} from "@remixicon/react";


type ReportType = "SALES" | "REVENUE" | "TEAM";

type Report = {
    id: string;
    name: string;
    type: ReportType;
    generatedAt: string;
    sizeKb: number;
};

const reports: Report[] = [
    {
        id: "1",
        name: "Sales Overview - November 2026",
        type: "SALES",
        generatedAt: "2026-11-27T14:45:00",
        sizeKb: 245,
    },
    {
        id: "2",
        name: "Monthly Revenue Report",
        type: "REVENUE",
        generatedAt: "2026-11-25T11:20:00",
        sizeKb: 198,
    },
    {
        id: "3",
        name: "Team Performance",
        type: "TEAM",
        generatedAt: "2026-11-22T21:10:00",
        sizeKb: 176,
    },
    {
        id: "4",
        name: "Sales by Product",
        type: "SALES",
        generatedAt: "2026-11-20T18:30:00",
        sizeKb: 210,
    },
];

const typeConfig: Record<
    ReportType,
    { label: string; badge: string; icon: typeof RiBarChartFill; iconColor: string }
> = {
    SALES: {
        label: "Sales",
        badge: "bg-purple-500/15 text-purple-300 border-purple-500/30",
        icon: RiBarChartFill,
        iconColor: "text-purple-400",
    },
    REVENUE: {
        label: "Revenue",
        badge: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
        icon: RiMoneyDollarCircleFill,
        iconColor: "text-emerald-400",
    },
    TEAM: {
        label: "Team",
        badge: "bg-blue-500/15 text-blue-300 border-blue-500/30",
        icon: RiTeamFill,
        iconColor: "text-blue-400",
    },
};

const gridCols = "grid grid-cols-[2.2fr_1fr_1.6fr_1fr_1.6fr] items-center";

export default function RecentReport() {
    return (
        <div className="px-4 py-2 bg-[#0B1224]">
            <div className="px-3 py-2 rounded-md card">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <RiFileList3Line size={23} className="text-blue-500" />
                        <h1 className="text-sm font-semibold">Recent Reports</h1>
                    </div>
                    <button
                        type="button"
                        className="flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium  group text-blue-500"
                    >
                        View All
                        <RiArrowRightLongLine size={14} className="group-hover:translate-x-1 transition-all duration-400" />
                    </button>
                </div>

                <div className="mt-3 overflow-x-auto text-xs">
                    <div className="min-w-[640px]">
                        <div className={`${gridCols} gap-3 border-b border-white/10 opacity-60`}>
                            <div className="py-2 font-medium">Report Name</div>
                            <div className="py-2 font-medium">Type</div>
                            <div className="py-2 font-medium">Generated On</div>
                            <div className="py-2 font-medium">File Size</div>
                            <div className="py-2 text-center font-medium">Actions</div>
                        </div>

                        {reports.map((report) => {
                            const cfg = typeConfig[report.type];
                            const Icon = cfg.icon;
                            return (
                                <div
                                    key={report.id}
                                    className={`${gridCols} gap-3 border-b border-white/10`}
                                >
                                    <div className="py-2">
                                        <div className="flex items-center gap-2.5">
                                            <Icon
                                                size={18}
                                                className={`shrink-0 ${cfg.iconColor}`}
                                            />
                                            <span className="font-medium">{report.name}</span>
                                        </div>
                                    </div>
                                    <div className="py-2">
                                        <span
                                            className={`inline-block rounded-md border px-2.5 py-0.5 text-[11px] font-medium ${cfg.badge}`}
                                        >
                                            {cfg.label}
                                        </span>
                                    </div>
                                    <div className="py-2 whitespace-nowrap opacity-80">
                                        report.generatedAt
                                    </div>
                                    <div className="py-2 opacity-80">{report.sizeKb} KB</div>
                                    <div className="py-2">
                                        <div className="flex items-center justify-center gap-2">
                                            <button
                                                type="button"
                                                className="flex items-center gap-1.5 rounded-md border border-white/10 bg-white/5 px-3 py-1.5 text-xs transition hover:bg-white/10"
                                            >
                                                <RiDownloadLine size={14} />
                                                Download
                                            </button>
                                            <button
                                                type="button"
                                                aria-label="More actions"
                                                className="rounded-md p-1.5 transition hover:bg-white/10"
                                            >
                                                <RiMoreFill size={16} />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    )
}