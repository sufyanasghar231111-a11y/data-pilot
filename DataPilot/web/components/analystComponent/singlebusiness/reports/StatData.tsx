import {
    RiFileChartFill,
    RiDownloadCloud2Fill,
    RiCalendarEventFill,
    RiHardDrive2Fill,
} from "@remixicon/react";

export default function StatData() {
    const data = [
        {
            name: "Total Reports",
            value: 10,
            icon: RiFileChartFill,
            color: "bg-blue-500/15 text-blue-400",
            vsLastMonth: 10,
        },
        {
            name: "Total Download",
            value: 10,
            icon: RiDownloadCloud2Fill,
            color: "bg-emerald-500/15 text-emerald-400",
            vsLastMonth: 10,
        },
        {
            name: "This Month",
            value: 10,
            icon: RiCalendarEventFill,
            color: "bg-violet-500/15 text-violet-400",
            vsLastMonth: 10,
        },
        {
            name: "Storage Used",
            value: 10,
            icon: RiHardDrive2Fill,
            color: "bg-amber-500/15 text-amber-400",
            vsLastMonth: 10,
        },
    ]
    return data
}