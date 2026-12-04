
import {
    RiShoppingCart2Fill,
    RiBox3Fill,
    RiMoneyDollarCircleFill,
    RiCalculatorFill,
} from "@remixicon/react";

export default function StatData() {
    const data = [
        {
            name: "Total Orders",
            value: 10,
            icon: RiShoppingCart2Fill,
            color: "bg-blue-500/15 text-blue-400",
            vsLastMonth: 12.5,
        },
        {
            name: "Units Sold",
            value: 10,
            icon: RiBox3Fill,
            color: "bg-purple-500/15 text-purple-400",
            vsLastMonth: 15.2,
        },
        {
            name: "Total Revenue",
            value: 10,
            icon: RiMoneyDollarCircleFill,
            color: "bg-emerald-500/15 text-emerald-400",
            vsLastMonth: 18.7,
        },
        {
            name: "Average Order Value",
            value: 10,
            icon: RiCalculatorFill,
            color: "bg-amber-500/15 text-amber-400",
            vsLastMonth: 5.1,
        },
    ];

    return data;
}
