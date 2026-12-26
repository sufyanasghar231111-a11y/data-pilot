import {
    RiMoneyDollarCircleFill,
    RiShoppingBag3Fill,
    RiAwardFill,
} from "@remixicon/react";

export default function StatData() {
    const data = [
        {
            name: "Revenue Growth",
            value: "10%",
            icon: RiMoneyDollarCircleFill,
            color: "bg-emerald-500/15 text-emerald-400",
            vsLastMonth: 0,
            text:"vs last month"
        },
        {
            name: "Total Orders",
            value: "10",
            icon: RiShoppingBag3Fill,
            color: "bg-blue-500/15 text-blue-400",
            vsLastMonth: 10,
            text:"vs last month"
        },
        {
            name: "Top Product",
            value: "Wireless Headphones",
            icon: RiAwardFill,
            color: "bg-amber-500/15 text-amber-400",
            vsLastMonth: 10,
            text:"of total sales"
        },
    ];

    return data
}