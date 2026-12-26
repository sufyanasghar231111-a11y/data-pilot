import { AllBusiness } from "@/contexts/BusinessContext";
import { industryConfig } from "../ownerpagecomponent/AllBusinesscomponent/AllBusinessDetail";
import { RiArrowRightSLine, RiTeamLine } from "@remixicon/react";
import { Names } from "@/utils/Names";
import { TimeAgo } from "@/utils/Time";
import { useAuth } from "@/contexts/authContext";

export default function BusinessSearchResult({ elem, selected }: { elem: AllBusiness, selected: string }) {
    const industry = industryConfig[elem.industry]
    const Icon = industry.icon
    const { user } = useAuth()
    return (
        <div
            className={`group flex items-center justify-between gap-4 p-4 rounded-xl
    ${elem.id === selected
                    ? 'bg-[#192641] border-[#52698D]'
                    : 'bg-[#111C33] border-[#26334B]/70 hover:bg-[#172440] hover:border-[#344766]'
                }
    border transition-all duration-300`}
        >
            <div className="flex  gap-3 min-w-0">

                <div className={`w-14 h-14 shrink-0 rounded-md border border-white/5 flex items-center justify-center ${industry.statusColor}`}>
                    <Icon className="text-2xl" />
                </div>

                <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                        <h1 className="text-sm font-semibold text-slate-200 group-hover:text-white transition-colors">
                            {elem.name}
                        </h1>

                        <span className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[10px] font-medium
                    ${elem.status === 'INACTIVE' && 'bg-gray-500/10 border-gray-500/30 text-gray-400'}
                    ${elem.status === 'ACTIVE' && 'bg-green-500/10 border-green-500/30 text-green-400'}
                    ${elem.status === 'SUSPENDED' && 'bg-amber-500/10 border-amber-500/30 text-amber-400'}
                `}>
                            <span className={`h-1.5 w-1.5 rounded-full
                        ${elem.status === 'INACTIVE' && 'bg-gray-500'}
                        ${elem.status === 'ACTIVE' && 'bg-green-500'}
                        ${elem.status === 'SUSPENDED' && 'bg-amber-500'}
                    `} />
                            {elem.status}
                        </span>
                    </div>

                    <p className="text-xs text-slate-400 mt-1 truncate max-w-md">
                        {elem.description}
                    </p>

                    <div className="flex items-center gap-5 mt-3">
                        <div>
                            <p className="text-[10px] text-slate-500">Industry</p>
                            <p className="text-xs text-slate-300 mt-0.5">{elem.industry}</p>
                        </div>

                        <div>
                            <p className="text-[10px] text-slate-500">Created</p>
                            <p className="text-xs text-slate-300 mt-0.5">
                                <TimeAgo time={elem.createdAt} timeZone={user?.timeZone ?? 'Asia/Karachi'} dateFormat={user?.dateFormat ?? 'YYYY-MM-DD'} />
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex flex-col items-end gap-2 shrink-0">

                <div className="flex items-center gap-2">
                    <RiTeamLine className="text-blue-400 text-sm" />
                    <span className="text-[11px] font-medium text-slate-400">
                        Business Team
                    </span>
                </div>

                <div className="flex items-center -space-x-2">
                    {elem.business?.slice(0, 3).map((member) => (
                        <div
                            key={member.id}
                            title={member.user.username}
                            className="w-9 h-9 rounded-full border-2 border-[#111C33] bg-blue-500/20 flex items-center justify-center text-[11px] font-semibold text-blue-300 hover:-translate-y-1 transition-transform"
                        >
                            <Names username={member.user.username} />
                        </div>
                    ))}

                    {elem.business?.length > 3 && (
                        <div className="w-9 h-9 rounded-full border-2 border-[#111C33] bg-[#26334B] flex items-center justify-center text-[10px] font-semibold text-slate-300">
                            +{elem.business.length - 3}
                        </div>
                    )}
                </div>

                <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    <span className="text-[10px] text-slate-400">
                        {elem.business.length} members
                    </span>
                </div>

            </div>
        </div>
    )
}