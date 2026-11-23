import { RiDatabase2Fill, RiFileChartLine, RiMoneyDollarCircleFill, RiUser3Fill } from "@remixicon/react";

export default function StatData() {

    const data = [
        {
            name: "Total Users",
            value: 10,
            icon: RiUser3Fill,
            color: "bg-blue-500/15 text-blue-400",
            vsLastMonth: 10,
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
            value: 10,
            icon: RiFileChartLine,
            color: "bg-amber-500/15 text-amber-400",
            vsLastMonth: 10,
        },
        {
            name: "Total Datasets",
            value: 10,
            icon: RiDatabase2Fill,
            color: "bg-cyan-500/15 text-cyan-400",
            vsLastMonth: 10,
        },
    ];

    return data
}