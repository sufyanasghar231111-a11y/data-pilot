import {
    RiMoneyDollarCircleFill,
    RiShoppingBag3Fill,
    RiBox3Fill,
    RiCoinsFill,
} from "@remixicon/react";

export default function StatData() {
    const data = [
        {
            name: "Total Revenue",
            value: 800000,
            icon: RiMoneyDollarCircleFill,
            color: "bg-emerald-500/15 text-emerald-400",
            vsLastMonth: 12.5,
        },
        {
            name: "Total Orders",
            value: 100,
            icon: RiShoppingBag3Fill,
            color: "bg-blue-500/15 text-blue-400",
            vsLastMonth: 12.5,
        },
        {
            name: "Units Sold",
            value: 200,
            icon: RiBox3Fill,
            color: "bg-violet-500/15 text-violet-400",
            vsLastMonth: 12.5,
        },
        {
            name: "Average Order Value",
            value: 20000,
            icon: RiCoinsFill,
            color: "bg-amber-500/15 text-amber-400",
            vsLastMonth: 12.5,
        },
    ];

    return data;
}