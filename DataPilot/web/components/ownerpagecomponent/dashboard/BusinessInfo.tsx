"use client"
import { useAuth } from "@/contexts/authContext";
import { useAppDispatch, useAppSelector } from "@/hooks/reduxHook";
import { RiApps2Line, RiBuilding2Fill, RiEdit2Line } from "@remixicon/react";
import { Industry, industryConfig } from "../AllBusinesscomponent/AllBusinessDetail";
import { setUpdateBusinessModal } from "@/store/slice/businessSlice";

export default function BusinessInfo() {
    const { singleBusiness } = useAppSelector((state) => state.singleBusiness)
    const { user } = useAuth()
    const status = industryConfig[singleBusiness?.industry as keyof typeof industryConfig] ?? industryConfig['Other']
    const Icon = status.icon || RiApps2Line
    const dispatch = useAppDispatch()
    return (
        <div className="w-[30%] card rounded-lg overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-[#26334B]">
                <div className="flex items-center gap-2.5">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500/10">
                        <RiBuilding2Fill size={18} className="text-blue-400" />
                    </div>
                    <h2 className="text-sm font-semibold text-gray-200">
                        Business Info
                    </h2>
                </div>

                <button onClick={() => {
                    dispatch(setUpdateBusinessModal(true))
                }} className="group flex items-center gap-1.5 rounded-md px-2 py-1.5 text-xs font-medium text-blue-400 transition-colors hover:bg-blue-500/10 hover:text-blue-300">
                    <RiEdit2Line size={15} />
                    Edit
                </button>
            </div>

            <div className="flex items-center justify-center gap-4 px-4 py-4 w-full pt-10">
                <div className="w-[40%] shrink-0">
                    <div className={`flex h-28 w-full items-center justify-center rounded-lg border ${status.statusColor}`}>
                        <Icon className="h-14 w-14" />
                    </div>
                </div>

                <div className="flex min-w-0 flex-1 flex-col gap-3">
                    <div className="flex gap-7">
                        <h1 className="text-[11px] text-gray-500">Name</h1>
                        <p className="truncate text-xs font-medium text-gray-200">{singleBusiness?.name}</p>
                    </div>

                    <div className="flex gap-7">
                        <h1 className="text-[11px] text-gray-500">Owner</h1>
                        <p className="truncate text-xs font-medium text-gray-200">{user?.email}</p>
                    </div>

                    <div className="flex gap-7">
                        <h1 className="text-[11px] text-gray-500">Created</h1>
                        <p className="truncate text-xs font-medium text-gray-200">{singleBusiness?.createdAt}</p>
                    </div>

                    <div className="flex gap-7">
                        <h1 className="text-[11px] text-gray-500">Status</h1>
                        <p className={`truncate text-xs font-medium  flex items-center gap-2 ${singleBusiness?.status === 'ACTIVE' && 'text-green-500'} ${singleBusiness?.status === 'INACTIVE' && 'text-gray-500'} ${singleBusiness?.status === "SUSPENDED" && 'text-amber-500'}`}><span className={`w-2.5 h-2.5 ${singleBusiness?.status === 'ACTIVE' && 'bg-green-500'} ${singleBusiness?.status === 'INACTIVE' && 'bg-gray-500'} ${singleBusiness?.status === "SUSPENDED" && 'bg-amber-500'} rounded-full`}></span>{singleBusiness?.status}</p>
                    </div>
                </div>
            </div>
        </div>
    );
}