"use client"
import { useAppSelector } from "@/hooks/reduxHook";
import {
    RiFileChartFill,
    RiDownloadCloudFill,
    RiCheckboxCircleFill,
    RiErrorWarningFill,
} from "@remixicon/react";

export default function StatData() {
    const { getReport } = useAppSelector((state) => state.getReport)
    const data = [
        {
            name: "Total Reports",
            value: getReport?.totalReport,
            icon: RiFileChartFill,
            color: "bg-blue-500/15 text-blue-400",
            vsLastMonth: getReport?.totalPercentage,
        },
        {
            name: "Downloads",
            value: getReport?.totalDownLoad,
            icon: RiDownloadCloudFill,
            color: "bg-purple-500/15 text-purple-400",
            vsLastMonth: getReport?.totalDownloadPercentage,
        },
        {
            name: "Complete",
            value: getReport?.totalComplete,
            icon: RiCheckboxCircleFill,
            color: "bg-emerald-500/15 text-emerald-400",
            vsLastMonth: getReport?.totalCompletePercentage,
        },
        {
            name: "Failed",
            value: getReport?.totalFailed,
            icon: RiErrorWarningFill,
            color: "bg-red-500/15 text-red-400",
            vsLastMonth: getReport?.totalFailedReportPercentage,
        },
    ];

    return data;
}