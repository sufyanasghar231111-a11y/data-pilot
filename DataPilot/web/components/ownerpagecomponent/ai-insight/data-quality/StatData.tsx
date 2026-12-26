import {
    RiDatabase2Fill,
    RiErrorWarningFill,
    RiShieldCheckFill,
} from "@remixicon/react";

export default function StatData() {
    const data = [
        {
            name: "Total Records",
            value: 10,
            icon: RiDatabase2Fill,
            color: "bg-blue-500/15 text-blue-400",
            desc: "Across all datasets",
        },
        {
            name: "Issues Detected",
            value: 10,
            icon: RiErrorWarningFill,
            color: "bg-amber-500/15 text-amber-400",
            desc: "Requires attention",
        },
        {
            name: "Clean Records",
            value: 10,
            icon: RiShieldCheckFill,
            color: "bg-emerald-500/15 text-emerald-400",
            desc: "98.5% processed",
        },
    ];

    return data;
}