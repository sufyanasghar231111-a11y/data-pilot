"use client"
import { useBusiness } from "@/contexts/BusinessContext";
import { RiBuilding2Fill, RiBuildingFill, RiBuildingLine, RiTeamFill } from "@remixicon/react";

export default function StatData() {

    const { businessStat } = useBusiness()

    const data = [
        {
            name: "Total Businesses",
            value: businessStat.totalBusiness,
            icon: RiBuildingFill,
            color: "bg-purple-500/15 text-purple-400",
            new: businessStat.newTotal,
            thisMonth: "New businesses this month"
        },
        {
            name: "Active Businesses",
            value: businessStat.activeBusiness,
            icon: RiBuilding2Fill,
            color: "bg-emerald-500/15 text-emerald-400",
            new: businessStat.newActive,
            thisMonth: "Activated this month"
        },
        {
            name: "Suspended Businesses",
            value: businessStat.suspendedBusiness,
            icon: RiBuildingLine,
            color: "bg-red-500/15 text-red-400",
            new: businessStat.newSuspended,
            thisMonth: "Suspended this month"
        },
        {
            name: "Total Analysts",
            value: businessStat.totalAnalyst,
            icon: RiTeamFill,
            color: "bg-blue-500/15 text-blue-400",
            new: businessStat.newAnalyst,
            thisMonth: "Joined this month"
        }
    ];

    return data
}