"use client"
import { useAnalytic } from "@/contexts/AnalyticContext";
import { useBusiness, useUpdateBusiness } from "@/contexts/BusinessContext";
import { useAppSelector } from "@/hooks/reduxHook";
import {
    RiTeamFill,
    RiMailSendFill,
    RiUserFollowFill,
} from "@remixicon/react";

export default function StatData() {
    const { stat } = useUpdateBusiness()
    const { getTeam} = useAppSelector((state) => state.teamMember )
    const data = [
        {
            name: "Total Members",
            value: stat.totalMember,
            icon: RiTeamFill,
            color: "bg-blue-500/15 text-blue-400",
            vsLastMonth: stat.memberPercentage,
        },
        {
            name: "Pending Invites",
            value: getTeam?.pendingRequest,
            icon: RiMailSendFill,
            color: "bg-amber-500/15 text-amber-400",
            vsLastMonth: getTeam?.invitationPercentage,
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