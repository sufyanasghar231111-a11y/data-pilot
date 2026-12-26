"use client"
import { useAuth } from "@/contexts/authContext";
import { useAppDispatch, useAppSelector } from "@/hooks/reduxHook";
import { Names } from "@/utils/Names";
import { MinHour, TimeAgo } from "@/utils/Time";
import {
    RiFileList3Line, RiBarChartFill, RiMoneyDollarCircleFill, RiTeamFill, RiDownloadLine, RiMoreFill, RiArrowRightLongLine, RiLoaderLine,
} from "@remixicon/react";
import { useEffect, useRef, useState } from "react";
import { reportThunk } from "@/store/thunk/reportThunk";
import { usePreference } from "@/contexts/OwnerSettingContext";
import ReportMoreDetail from "@/modals/ReportMoreDetail";
import ReportFilter from "./ReportFilter";
import { formatConfig, statusConfig } from "@/types/reportType";

type ReportType = "SALES" | "REVENUE" | "TEAM";

export const typeConfig: Record<
    ReportType,
    { label: string; badge: string; icon: typeof RiBarChartFill; iconColor: string }
> = {
    SALES: {
        label: "Sales",
        badge: "bg-purple-500/15 text-purple-300 border-purple-500/30",
        icon: RiBarChartFill,
        iconColor: "text-purple-400",
    },
    REVENUE: {
        label: "Revenue",
        badge: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
        icon: RiMoneyDollarCircleFill,
        iconColor: "text-emerald-400",
    },
    TEAM: {
        label: "Team",
        badge: "bg-blue-500/15 text-blue-300 border-blue-500/30",
        icon: RiTeamFill,
        iconColor: "text-blue-400",
    },
};

const gridCols = "grid grid-cols-[1.6fr_2.2fr_1fr_1fr_1fr_2fr_1fr_1fr] items-center";

export default function RecentReport() {

    const { getReport } = useAppSelector((state) => state.getReport)
    const { authReady, user } = useAuth()
    const dispatch = useAppDispatch()
    const { singleBusiness } = useAppSelector((state) => state.singleBusiness)
    const { page, loadingMore, hasMore, reportLoading } = useAppSelector((state) => state.getReport)

    const observerRef = useRef<HTMLDivElement>(null)
    const { reportSearch, reportTypeFilter, reportFormat } = useAppSelector((state) => state.reportFilter)

    useEffect(() => {

        const target = observerRef.current
        const businessId = singleBusiness?.id;
        if (!authReady || !user || !businessId || !target || !hasMore || loadingMore || reportLoading) return

        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                dispatch(reportThunk({ businessId: businessId, page: page + 1, reportType: reportTypeFilter, reportFormat }))
            }
        },
            {
                threshold: 0.1
            }
        )

        observer.observe(target)

        return () => observer.disconnect()

    }, [authReady, dispatch, singleBusiness?.id, user, page, hasMore, loadingMore, reportTypeFilter, reportFormat, reportLoading])


    useEffect(() => {

        const businessId = singleBusiness?.id;
        if (!authReady || !user || !businessId) return
        dispatch(reportThunk({ businessId, page: 1, reportType: reportTypeFilter, reportFormat }))
    }, [authReady, dispatch, reportFormat, reportTypeFilter, singleBusiness?.id, user])

    const { downloadReport, loadingGenerateReport } = usePreference()
    const [reportId, setReportId] = useState<string | null>(null)

    function handleOpen(id: string) {
        setReportId(prev => prev === id ? null : id)
    }

    const searchData = reportSearch.trim().toLocaleLowerCase()

    const filterData = getReport?.getReport.filter(elem => elem.reportName.toLocaleLowerCase().includes(searchData)
        || elem.reportType.toLocaleLowerCase().includes(searchData)
        || elem.format.toLocaleLowerCase().includes(searchData)
    )


    return (
        <div className="px-4 py-2 bg-[#0B1224]">
            <ReportFilter />
            <div className="px-3 py-2 rounded-md card">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <RiFileList3Line size={23} className="text-blue-500" />
                        <h1 className="text-sm font-semibold">Recent Reports</h1>
                    </div>
                    <button
                        type="button"
                        className="flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium  group text-blue-500"
                    >
                        View All
                        <RiArrowRightLongLine size={14} className="group-hover:translate-x-1 transition-all duration-400" />
                    </button>
                </div>

                <div className="mt-3 overflow-x-auto custom-scrollbar text-xs">
                    <div className="min-w-[640px]">
                        <div className={`${gridCols} gap-3 border-b border-white/10 opacity-60`}>
                            <div className="py-2 font-medium">Report Name</div>
                            <div className="py-2 font-medium">Generated By</div>
                            <div className="py-2 font-medium">Type</div>
                            <div className="py-2 font-medium">Format</div>
                            <div className="py-2 font-medium">Status</div>
                            <div className="py-2 font-medium">Generated On</div>
                            <div className="py-2 font-medium">File Size</div>
                            <div className="py-2 text-center font-medium">Actions</div>
                        </div>

                        {
                            (filterData?.length || 0) > 0 ? (
                                filterData?.map((report) => {
                                    const cfg = typeConfig[report.reportType];
                                    const Icon = cfg.icon;
                                    const format = formatConfig[report.format]
                                    const status = statusConfig[report.status]
                                    return (
                                        <div
                                            key={report.id}
                                            className={`${gridCols} gap-3 border-b border-white/10`}
                                        >
                                            <div className="py-2">
                                                <div className="flex items-center gap-2.5">
                                                    <Icon
                                                        size={18}
                                                        className={`shrink-0 ${cfg.iconColor}`}
                                                    />
                                                    <div>
                                                        <div className="font-medium text-sm">{report.reportName}</div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <div className="flex items-center justify-center w-8 h-8 bg-gray-800 border-gray-500 rounded-full">
                                                    <Names username={report.reportOwner.username} />
                                                </div>
                                                <div>
                                                    <div className="text-sm font-semibold">{report.reportOwner.username}</div>
                                                    <div className="text-[11px] text-gray-400">{report.reportOwner.role}</div>
                                                </div>
                                            </div>
                                            <div className="py-2">
                                                <span
                                                    className={`inline-block rounded-md border px-2.5 py-0.5 text-[11px] font-medium ${cfg.badge}`}
                                                >
                                                    {cfg.label}
                                                </span>
                                            </div>
                                            <div className="py-2">
                                                <span
                                                    className={`inline-block rounded-md border px-2.5 py-0.5 text-[11px] font-medium ${format.badge}`}
                                                >
                                                    {format.label}
                                                </span>
                                            </div>
                                            <div className="py-2">
                                                <span
                                                    className={`inline-block rounded-md border px-2.5 py-0.5 text-[11px] font-medium ${status.badge}`}
                                                >
                                                    {status.label}
                                                </span>
                                            </div>

                                            <div className="py-2 whitespace-nowrap opacity-80 flex items-center gap-2 ">
                                                <TimeAgo time={report.createdAt} timeZone={user?.timeZone ?? "Asia/Karachi"} dateFormat={user?.dateFormat ?? 'YYYY-MM-DD'} /> <span className="w-1 h-1 rounded-full bg-gray-500 "></span>
                                                <MinHour time={report.createdAt} timeZone={user?.timeZone ?? "Asia/Karachi"} />
                                            </div>
                                            <div className="py-2 opacity-80">{report.reportSize >= 1024 * 1024 ? `${(report.reportSize / (1024 * 1024)).toFixed(2)} MB` : `${(report.reportSize / 1024).toFixed(2)} KB`}</div>
                                            <div className="py-2">
                                                <div className="flex items-center justify-center gap-2">
                                                    <button disabled={loadingGenerateReport === report.id || report.status === 'FAILED'} onClick={() => { downloadReport(report.id, report.format, report.reportName) }}
                                                        type="button"
                                                        className="flex items-center disabled:opacity-60 disabled:cursor-not-allowed gap-1.5 rounded-md border border-white/10 bg-white/5 px-3 py-1.5 text-xs transition hover:bg-white/10"
                                                    >
                                                        {
                                                            loadingGenerateReport === report.id ? <RiLoaderLine className=" animate-spin" size={14} /> : <RiDownloadLine size={14} />
                                                        }
                                                    </button>
                                                    <div onClick={() => { handleOpen(report.id) }}
                                                        className="rounded-md p-1.5 transition hover:bg-white/10 relative"
                                                    >
                                                        <RiMoreFill size={16} />
                                                        <ReportMoreDetail reportId={reportId} report={report} />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })
                            ) : (
                                <div className="flex items-center justify-center text-gray-500 pt-7 pb-1">
                                    No Report Found
                                </div>
                            )
                        }

                        <div ref={observerRef} className="py-2 text-center">
                            {
                                loadingMore && (
                                    <p className="text-sm text-gray-400">
                                        Loading more reports...
                                    </p>
                                )
                            }
                        </div>
                        {
                            !hasMore && (getReport?.getReport.length || 0) > 0 && (
                                <div className=" text-sm text-center" >
                                    You Reach Limit...
                                </div>
                            )
                        }
                    </div>
                </div>
            </div>
        </div>
    )
}