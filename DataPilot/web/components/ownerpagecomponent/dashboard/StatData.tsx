"use client"
import { useUpdateBusiness } from "@/contexts/BusinessContext";
import { RiDatabase2Fill, RiFileChartLine, RiMoneyDollarCircleFill, RiUser3Fill } from "@remixicon/react";

export default function StatData() {
    const { stat } = useUpdateBusiness()
    const data = [
        {
            name: "Total Users",
            value: stat.totalMember,
            icon: RiUser3Fill,
            color: "bg-blue-500/15 text-blue-400",
            vsLastMonth: stat.memberPercentage,
        },
        {
            name: "Total Revenue",
            value: 10,
            icon: RiMoneyDollarCircleFill,
            color: "bg-emerald-500/15 text-emerald-400",
            vsLastMonth: 10,
        },
        {
            name: "Total Reports",
            value: stat.totalReport,
            icon: RiFileChartLine,
            color: "bg-amber-500/15 text-amber-400",
            vsLastMonth: stat.reportPercentage,
        },
        {
            name: "Total Datasets",
            value: stat.totalDataSet,
            icon: RiDatabase2Fill,
            color: "bg-cyan-500/15 text-cyan-400",
            vsLastMonth: stat.datasetPercentage,
        },
    ];

    return data
}