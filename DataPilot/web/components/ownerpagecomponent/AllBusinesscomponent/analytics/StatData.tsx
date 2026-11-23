"use client"
import { useAnalytic } from "@/contexts/AnalyticContext";
import { useBusiness } from "@/contexts/BusinessContext";
import { RiBuildingFill, RiFileChartFill, RiGroupFill, RiMoneyDollarCircleFill } from "@remixicon/react";

export default function AnalyticStatData() {
    const { statData } = useAnalytic()
    const { businessStat } = useBusiness()
    const data = [
        {
            name: "Total Businesses",
            value: businessStat.totalBusiness,
            icon: RiBuildingFill,
            color: "bg-purple-500/15 text-purple-400",
            vsLastMonth: statData.compareBusiness,
        },
        {
            name: "Total Revenue",
            value: 100,
            icon: RiMoneyDollarCircleFill,
            color: "bg-emerald-500/15 text-emerald-400",
            vsLastMonth: 10,
        },
        {
            name: "Total Users",
            value: businessStat.totalAnalyst,
            icon: RiGroupFill,
            color: "bg-blue-500/15 text-blue-400",
            vsLastMonth: statData.compareAnalyst,
        },
        {
            name: "Total Reports",
            value: statData.totalReport,
            icon: RiFileChartFill,
            color: "bg-orange-500/15 text-orange-400",
            vsLastMonth: statData.totalReportPercentage,
        },
    ]

    return data
}