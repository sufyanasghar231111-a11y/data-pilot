import {
    RiMoneyDollarCircleFill,
    RiShoppingCart2Fill,
    RiBox3Fill,
    RiFundsBoxFill
} from "@remixicon/react";

export default function StatData() {
    const data = [
        {
            name: "Total Revenue",
            value: 10,
            icon: RiMoneyDollarCircleFill,
            color: "bg-emerald-500/15 text-emerald-400",
            vsLastMonth: 10,
        },
        {
            name: "Total Orders",
            value: 10,
            icon: RiShoppingCart2Fill,
            color: "bg-blue-500/15 text-blue-400",
            vsLastMonth: 10,
        },
        {
            name: "Units Sold",
            value: 10,
            icon: RiBox3Fill,
            color: "bg-orange-500/15 text-orange-400",
            vsLastMonth: 10,
        },
        {
            name: "Average Order Value",
            value: 10,
            icon: RiFundsBoxFill,
            color: "bg-violet-500/15 text-violet-400",
            vsLastMonth: 10,
        },
    ];

    return data;
}