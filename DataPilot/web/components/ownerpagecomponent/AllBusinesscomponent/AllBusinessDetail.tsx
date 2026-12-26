"use client"
import { useBusiness } from "@/contexts/BusinessContext";
import BusinessDetailModal from "@/modals/BusinessDetailModel";
import { RiApps2Line, RiArrowRightLongLine, RiBankLine, RiBuilding2Line, RiCalendar2Line, RiComputerLine, RiGraduationCapLine, RiHeartPulseLine, RiMoreLine, RiRestaurantLine, RiShoppingCart2Line, RiStore2Line, RiTeamLine } from "@remixicon/react";
import Link from "next/link";
import { ElementType } from "react";

export type Industry = | "RETAIL" | "E_COMMERCE" | "TECHNOLOGY" | "HEALTHCARE" | "FINANCE" | "EDUCATION" | "MANUFACTURING" | "FOOD_AND_BEVERAGE" | "Other";

export const industryConfig: Record<Industry, {
    label: string;
    icon: ElementType;
    style: string;
    statusColor: string;
    indicator: string;
}> = {
    RETAIL: {
        label: "Retail",
        icon: RiStore2Line,
        style: "bg-blue-500/10 text-blue-400 border-blue-500/20",
        statusColor: "bg-blue-500/10 text-blue-400 border-blue-500/20",
        indicator: "bg-blue-500"
    },
    "E_COMMERCE": {
        label: "E-commerce",
        icon: RiShoppingCart2Line,
        style: "bg-purple-500/10 text-purple-400 border-purple-500/20",
        statusColor: "bg-purple-500/10 text-purple-400 border-purple-500/20",
        indicator: "bg-purple-500"
    },
    TECHNOLOGY: {
        label: "Technology",
        icon: RiComputerLine,
        style: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
        statusColor: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
        indicator: "bg-cyan-500"
    },
    HEALTHCARE: {
        label: "Healthcare",
        icon: RiHeartPulseLine,
        style: "bg-red-500/10 text-red-400 border-red-500/20",
        statusColor: "bg-red-500/10 text-red-400 border-red-500/20",
        indicator: "bg-red-500"
    },
    FINANCE: {
        label: "Finance",
        icon: RiBankLine,
        style: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
        statusColor: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
        indicator: "bg-emerald-500"
    },
    EDUCATION: {
        label: "Education",
        icon: RiGraduationCapLine,
        style: "bg-amber-500/10 text-amber-400 border-amber-500/20",
        statusColor: "bg-amber-500/10 text-amber-400 border-amber-500/20",
        indicator: "bg-amber-500"
    },
    MANUFACTURING: {
        label: "Manufacturing",
        icon: RiBuilding2Line,
        style: "bg-orange-500/10 text-orange-400 border-orange-500/20",
        statusColor: "bg-orange-500/10 text-orange-400 border-orange-500/20",
        indicator: "bg-orange-500"
    },
    "FOOD_AND_BEVERAGE": {
        label: "Food & Beverage",
        icon: RiRestaurantLine,
        style: "bg-pink-500/10 text-pink-400 border-pink-500/20",
        statusColor: "bg-pink-500/10 text-pink-400 border-pink-500/20",
        indicator: "bg-pink-500"
    },
    Other: {
        label: "Other",
        icon: RiApps2Line,
        style: "bg-gray-500/10 text-gray-400 border-gray-500/20",
        statusColor: "bg-gray-500/10 text-gray-400 border-gray-500/20",
        indicator: "bg-gray-500"
    }
};

export default function AllBusinessDetail() {

    const { getBusiness, setToggle } = useBusiness()

    function handleOpen(id: string) {
        setToggle(prev =>
            prev === id ? null : id
        )
    }

    return (
        <div className="px-4  flex items-center flex-wrap gap-3 bg-[#0B1224] pb-4">
            {
                getBusiness.map((elem) => {
                    const status = industryConfig[elem.industry]
                    const Icon = status?.icon ?? RiApps2Line
                    
                    return <div key={elem.id} className="w-85 shrink-0 rounded-xl border border-[#26334B] bg-[#111C33] p-4 transition-all duration-300">
                        <div className="flex items-start justify-between relative">
                            <div className="flex min-w-0 items-center gap-3">
                                <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${status?.style} border`}>
                                    <Icon size={23} />
                                </div>

                                <div className="min-w-0">
                                    <h1 className="truncate text-base font-semibold text-white">
                                        {elem.name}
                                    </h1>

                                    <span className={`mt-1 inline-flex items-center gap-1.5 rounded-full border ${status?.statusColor} px-2.5 py-0.5 text-xs font-medium `}>
                                        <span className={`h-1.5 w-1.5 rounded-full ${status?.indicator}`} />
                                        {status?.label}
                                    </span>
                                    <span className={`mt-1 ml-2 inline-flex items-center gap-1.5 rounded-full border ${elem.status === 'INACTIVE' && 'bg-gray-500/10 border-gray-500 text-gray-500'} ${elem.status === 'ACTIVE' && 'bg-green-500/10 border-green-500 text-green-500'} ${elem.status === 'SUSPENDED' && 'bg-amber-500/10 border-amber-500 text-amber-500'} px-2.5 py-0.5 text-[10px] font-medium  `}>
                                        <span className={`h-1.5 w-1.5 rounded-full ${elem.status === 'INACTIVE' && 'bg-gray-500'} ${elem.status === 'ACTIVE' && 'bg-green-500'} ${elem.status === 'SUSPENDED' && 'bg-amber-500'} `} />
                                        {elem.status}
                                    </span>
                                </div>
                            </div>

                            <button onClick={() => {
                                if (!elem.id) return
                                handleOpen(elem.id)
                            }} className="rounded-lg p-2 text-gray-400 transition-colors hover:bg-white/5 hover:text-white">
                                <RiMoreLine size={19} />
                            </button>
                            <BusinessDetailModal id={elem.id} />
                        </div>

                        <p className="mt-5 min-h-[40px] text-sm leading-6 text-gray-400">
                            {elem.description}
                        </p>

                        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#26334B] pt-4">
                            <div className="flex items-center gap-1.5">
                                <RiTeamLine size={16} className="text-gray-500" />
                                <span className="text-xs text-gray-300">{elem.business.length} Analysts</span>
                            </div>

                            <div className="flex items-center gap-1.5">
                                <RiCalendar2Line size={16} className="text-gray-500" />
                                <span className="text-xs text-gray-300">Jan 10, 2025</span>
                            </div>
                        </div>
                        <Link href={`/owner/business/${elem.id}/dashboard`}>
                            <button className="group mt-4 flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#26334B] bg-[#17243D] py-2.5 text-sm font-medium text-gray-300 transition-all duration-300 hover:border-[#3A4963] hover:bg-[#1B2B47] hover:text-white">
                                View Details
                                <RiArrowRightLongLine
                                    size={16}
                                    className="transition-transform duration-300 group-hover:translate-x-1"
                                />
                            </button>
                        </Link>
                    </div>
                })
            }

        </div>
    )
}