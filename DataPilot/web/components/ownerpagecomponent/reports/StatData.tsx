import {
    RiFileChartFill,
    RiDownloadCloudFill,
    RiCheckboxCircleFill,
    RiErrorWarningFill,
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
            name: "Downloads",
            value: 10,
            icon: RiDownloadCloudFill,
            color: "bg-purple-500/15 text-purple-400",
            vsLastMonth: 10,
        },
        {
            name: "Complete",
            value: 10,
            icon: RiCheckboxCircleFill,
            color: "bg-emerald-500/15 text-emerald-400",
            vsLastMonth: 10,
        },
        {
            name: "Failed",
            value: 10,
            icon: RiErrorWarningFill,
            color: "bg-red-500/15 text-red-400",
            vsLastMonth: 10,
        },
    ];

    return data;
}