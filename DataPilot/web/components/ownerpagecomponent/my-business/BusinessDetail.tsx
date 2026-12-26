"use client"
import { useAuth } from "@/contexts/authContext";
import { useAppSelector } from "@/hooks/reduxHook";
import { TimeAgo } from "@/utils/Time";
import { RiHotelLine, RiTeamFill, RiTimeLine } from "@remixicon/react";
import { industryConfig } from "../AllBusinesscomponent/AllBusinessDetail";
import { useUpdateBusiness } from "@/contexts/BusinessContext";

export default function BusinessDetail() {
    const { singleBusiness } = useAppSelector((state) => state.singleBusiness)
    const { user } = useAuth()
    const status = industryConfig[singleBusiness?.industry as keyof typeof industryConfig] ?? industryConfig.Other
    const Icon = status.icon
    const { stat } = useUpdateBusiness()

    return (
        <div className="flex items-center card mx-3 mt-4 mb-1 rounded-lg px-4 py-5">
            <div className="flex w-[50%] items-center gap-4">
                <div className={`flex h-30 w-30 shrink-0 items-center justify-center rounded-lg border ${status.style}`}>
                    <Icon size={55} />
                </div>

                <div className="min-w-0 flex-1">
                    <div className="mb-2 flex flex-wrap items-center gap-3">
                        <h1 className="text-base font-semibold text-gray-100">
                            {singleBusiness?.name}
                        </h1>
                        <span className={`rounded-full border ${singleBusiness?.status === 'INACTIVE' && 'bg-gray-500/10 border-gray-500 text-gray-500'} ${singleBusiness?.status === 'ACTIVE' && 'bg-green-500/10 border-green-500 text-green-500'} ${singleBusiness?.status === 'SUSPENDED' && 'bg-amber-500/10 border-amber-500 text-amber-500'} px-2.5 py-1 text-[10px] font-medium `}>
                            {singleBusiness?.status}
                        </span>
                    </div>

                    <div className="mb-4 max-w-[400px] text-xs leading-relaxed text-gray-400">
                        {singleBusiness?.description}
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2 border-r border-[#26334B] pr-4">
                            <RiTimeLine size={17} className="shrink-0 text-gray-500" />
                            <div>
                                <h1 className="text-[10px] text-gray-500">Created</h1>
                                <h1 className="mt-0.5 text-xs font-medium text-gray-300">
                                    {singleBusiness?.createdAt && (
                                        <TimeAgo time={singleBusiness?.createdAt} timeZone={user?.timeZone ?? 'Asia/Karachi'} dateFormat={user?.dateFormat ?? 'YYYY-MM-DD'} />
                                    )}
                                </h1>
                            </div>
                        </div>

                        <div className="flex items-center gap-2">
                            <RiHotelLine size={17} className="shrink-0 text-gray-500" />
                            <div>
                                <h1 className="text-[10px] text-gray-500">Industry</h1>
                                <h1 className="mt-0.5 text-xs font-medium text-gray-300">
                                    {singleBusiness?.industry}
                                </h1>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex w-[50%] items-center justify-around gap-3">
                <div className="flex  gap-2.5 border-l border-[#26334B] pl-4">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-blue-400">
                        <RiTeamFill size={19} />
                    </div>
                    <div>
                        <h1 className="text-[11px] text-gray-500">Total Member</h1>
                        <h1 className="mt-1 text-lg font-semibold text-gray-100">{stat.totalMember}</h1>
                        <h1 className="mt-1 w-fit rounded-full bg-green-500/10 px-2 py-0.5 text-[10px] font-medium text-green-400">
                            +{stat.newThisMonthTeam}
                        </h1>
                    </div>
                </div>

                <div className="flex  gap-2.5 border-l border-[#26334B] pl-4">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-blue-400">
                        <RiTeamFill size={19} />
                    </div>
                    <div>
                        <h1 className="text-[11px] text-gray-500">Total DataSets</h1>
                        <h1 className="mt-1 text-lg font-semibold text-gray-100">{stat.totalDataSet}</h1>
                        <h1 className="mt-1 w-fit rounded-full bg-green-500/10 px-2 py-0.5 text-[10px] font-medium text-green-400">
                            +{stat.newThisMonthDataSet}
                        </h1>
                    </div>
                </div>

                <div className="flex  gap-2.5 border-l border-[#26334B] pl-4">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-blue-400">
                        <RiTeamFill size={19} />
                    </div>
                    <div>
                        <h1 className="text-[11px] text-gray-500">Total Reports</h1>
                        <h1 className="mt-1 text-lg font-semibold text-gray-100">{stat.totalReport}</h1>
                        <h1 className="mt-1 w-fit rounded-full bg-green-500/10 px-2 py-0.5 text-[10px] font-medium text-green-400">
                            +{stat.newThisMonthReport}
                        </h1>
                    </div>
                </div>
            </div>
        </div>
    );
}