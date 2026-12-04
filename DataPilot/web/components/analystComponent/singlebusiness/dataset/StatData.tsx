import {
    RiFileList3Fill,
    RiCheckboxCircleFill,
    RiLoader4Fill,
    RiErrorWarningFill,
} from "@remixicon/react";

export default function StatData() {
    const data = [
        {
            name: "Total Datasets",
            value: 10,
            icon: RiFileList3Fill,
            color: "bg-blue-500/15 text-blue-400",
            vsLastMonth: 12.5,
        },
        {
            name: "Processed",
            value: 10,
            icon: RiCheckboxCircleFill,
            color: "bg-emerald-500/15 text-emerald-400",
            vsLastMonth: 12.5,
        },
        {
            name: "Processing",
            value: 10,
            icon: RiLoader4Fill,
            color: "bg-amber-500/15 text-amber-400",
            vsLastMonth: 12.5,
        },
        {
            name: "Failed",
            value: 10,
            icon: RiErrorWarningFill,
            color: "bg-red-500/15 text-red-400",
            vsLastMonth: 12.5,
        },
    ]

    return data
}