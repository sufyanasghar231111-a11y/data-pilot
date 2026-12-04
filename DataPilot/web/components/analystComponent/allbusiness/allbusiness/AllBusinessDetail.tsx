"use client"
import { industryConfig } from "@/components/ownerpagecomponent/AllBusinesscomponent/AllBusinessDetail"
import { useAnalyst } from "@/contexts/AnalystContext"
import { RiArrowRightLongLine, RiCalendar2Line, RiMoreLine, RiTeamLine } from "@remixicon/react"
import Link from "next/link"

export default function AllBusinessDetail() {
    const { analystBusiness } = useAnalyst()

    return (
        <div className="px-4  flex items-center flex-wrap gap-3 bg-[#0B1224] py-3">
            {
                analystBusiness.map((elem) => {
                    const status = industryConfig[elem.business.industry as 'Other']
                    const Icon = status.icon
                    return <div key={elem.business.id} className="w-85 shrink-0 rounded-xl border border-[#26334B] bg-[#111C33] p-4 transition-all duration-300">
                        <div className="flex items-start justify-between relative">
                            <div className="flex min-w-0 items-center gap-3">
                                <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${status.style} border`}>
                                    <Icon size={23} />
                                </div>

                                <div className="min-w-0">
                                    <h1 className="truncate text-base font-semibold text-white">
                                        {elem.business.name}
                                    </h1>

                                    <span className={`mt-1 inline-flex items-center gap-1.5 rounded-full border ${status.statusColor} px-2.5 py-0.5 text-xs font-medium `}>
                                        <span className={`h-1.5 w-1.5 rounded-full ${status.indicator}`} />
                                        {status.label}
                                    </span>
                                    <span className={`mt-1 ml-2 inline-flex items-center gap-1.5 rounded-full border ${elem.business.status === 'INACTIVE' && 'bg-gray-500/10 border-gray-500 text-gray-500'} ${elem.business.status === 'ACTIVE' && 'bg-green-500/10 border-green-500 text-green-500'} ${elem.business.status === 'SUSPENDED' && 'bg-amber-500/10 border-amber-500 text-amber-500'} px-2.5 py-0.5 text-[10px] font-medium  `}>
                                        <span className={`h-1.5 w-1.5 rounded-full ${elem.business.status === 'INACTIVE' && 'bg-gray-500'} ${elem.business.status === 'ACTIVE' && 'bg-green-500'} ${elem.business.status === 'SUSPENDED' && 'bg-amber-500'} `} />
                                        {elem.business.status}
                                    </span>
                                </div>
                            </div>

                            <button onClick={() => {
                            }} className="rounded-lg p-2 text-gray-400 transition-colors hover:bg-white/5 hover:text-white">
                                <RiMoreLine size={19} />
                            </button>
                        </div>

                        <p className="mt-5 min-h-[40px] text-sm leading-6 text-gray-400">
                            {elem.business.description}
                        </p>

                        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#26334B] pt-4">
                            <div className="flex items-center gap-1.5">
                                <RiTeamLine size={16} className="text-gray-500" />
                                <span className="text-xs text-gray-300">{elem.business.business.length} Analysts</span>
                            </div>

                            <div className="flex items-center gap-1.5">
                                <RiCalendar2Line size={16} className="text-gray-500" />
                                <span className="text-xs text-gray-300">Jan 10, 2025</span>
                            </div>
                        </div>
                        <Link href={`/analyst/business/${elem.business.id}/dashboard`}>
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