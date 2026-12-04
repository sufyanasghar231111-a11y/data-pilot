import {
    RiMoneyDollarCircleFill,
    RiShoppingBag3Fill,
    RiShoppingBasket2Fill,
    RiStackFill
} from "@remixicon/react";

export default function AnalyticsStatData() {
    const data = [
        {
            name: "Total Revenue",
            value: 10,
            icon: RiMoneyDollarCircleFill,
            color: "bg-emerald-500/15 text-emerald-400",
            vsLastMonth: 10,
        },
        {
            name: "Orders",
            value: 10,
            icon: RiShoppingBag3Fill,
            color: "bg-blue-500/15 text-blue-400",
            vsLastMonth: 10,
        },
        {
            name: "Order Value",
            value: 10,
            icon: RiShoppingBasket2Fill,
            color: "bg-purple-500/15 text-purple-400",
            vsLastMonth: 10,
        },
        {
            name: "Units Sold",
            value: 10,
            icon: RiStackFill,
            color: "bg-orange-500/15 text-orange-400",
            vsLastMonth: 10,
        },
    ];

    return data
}