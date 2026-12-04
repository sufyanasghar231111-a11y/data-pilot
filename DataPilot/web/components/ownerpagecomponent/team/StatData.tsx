import {
    RiTeamFill,
    RiMailSendFill,
    RiUserFollowFill,
} from "@remixicon/react";

export default function StatData() {
    const data = [
        {
            name: "Total Members",
            value: 10,
            icon: RiTeamFill,
            color: "bg-blue-500/15 text-blue-400",
            vsLastMonth: 10,
        },
        {
            name: "Pending Invites",
            value: 10,
            icon: RiMailSendFill,
            color: "bg-amber-500/15 text-amber-400",
            vsLastMonth: 10,
        },
        {
            name: "Active Analysts",
            value: 10,
            icon: RiUserFollowFill,
            color: "bg-emerald-500/15 text-emerald-400",
            vsLastMonth: 10,
        },
    ];

    return data;
}