import {
    RiBuilding2Fill,
    RiCheckboxCircleFill,
    RiMailUnreadFill
} from "@remixicon/react";

export default function StatData() {
    const data = [
        {
            name: "Assigned Businesses",
            value: 10,
            icon: RiBuilding2Fill,
            color: "bg-blue-500/15 text-blue-400",
            vsLastMonth: 10,
        },
        {
            name: "Active Businesses",
            value: 10,
            icon: RiCheckboxCircleFill,
            color: "bg-emerald-500/15 text-emerald-400",
            vsLastMonth: -10,
        },
        {
            name: "Pending Invitations",
            value: 10,
            icon: RiMailUnreadFill,
            color: "bg-amber-500/15 text-amber-400",
            vsLastMonth: 10,
        },
    ];

    return data;
}