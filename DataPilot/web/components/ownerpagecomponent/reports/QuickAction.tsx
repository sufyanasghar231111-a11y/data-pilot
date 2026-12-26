"use client"
import { usePreference } from "@/contexts/OwnerSettingContext";
import { useAppDispatch, useAppSelector } from "@/hooks/reduxHook";
import { setFormat, setQuickLoader, setReportName, setReportStatus, setReportType, setRevenueLoader } from "@/store/slice/ReportSlice";
import { generateReportThunk } from "@/store/thunk/reportThunk";
import {
    RiFlashlightFill,
    RiBarChartFill,
    RiBox3Fill,
    RiPieChart2Fill,
    RiStackFill,
    RiArrowRightLine,
    RiLoader2Line,
} from "@remixicon/react";

export default function QuickAction() {
    const dispatch = useAppDispatch()
    const { singleBusiness } = useAppSelector((state) => state.singleBusiness)
    const { setReportId } = usePreference()
    const { quickLoader, revenueLoader } = useAppSelector((state) => state.quickLoader)

    async function GenerateReportTeam() {
        if (!singleBusiness?.id) return
        dispatch(setQuickLoader(true))
        dispatch(setReportName('Team Report'))
        dispatch(setReportType('TEAM'))
        dispatch(setFormat('PDF'))

        const report = await dispatch(generateReportThunk({ businessId: singleBusiness?.id, reportName: 'Team Report', reportType: 'TEAM', format: 'PDF' })).unwrap()
        setReportId(report.id)

        dispatch(setReportName(''))
        dispatch(setReportType(''))
        dispatch(setFormat(''))
        dispatch(setReportStatus(''))
        dispatch(setQuickLoader(false))

    }

    async function RevenueReport() {
        if (!singleBusiness?.id) return
        dispatch(setRevenueLoader(true))
        dispatch(setReportName('Revenue Report'))
        dispatch(setReportType('REVENUE'))
        dispatch(setFormat('PDF'))

        const report = await dispatch(generateReportThunk({ businessId: singleBusiness?.id, reportName: 'Revenue Report', reportType: 'REVENUE', format: 'PDF' })).unwrap()
        setReportId(report.id)

        dispatch(setReportName(''))
        dispatch(setReportType(''))
        dispatch(setFormat(''))
        dispatch(setReportStatus(''))
        dispatch(setRevenueLoader(false))

    }

    return (
        <div className="w-[32%] card px-3 py-2 rounded-md">
            <div className="flex items-center gap-2">
                <RiFlashlightFill size={22} className="text-blue-500" />
                <h1 className="text-sm font-semibold">Quick Reports</h1>
            </div>
            <p className="text-xs opacity-60 mt-1 mb-3">
                Get instant insights with pre-built reports.
            </p>

            <div className="flex flex-col gap-2">
                <button disabled={quickLoader} onClick={() => {
                    GenerateReportTeam()
                }}
                    type="button"
                    className="group disabled:opacity-65 disabled:cursor-not-allowed flex w-full items-center gap-4 rounded-lg border border-white/10 bg-white/5 px-3 py-2.5 text-left transition hover:border-white/20 hover:bg-white/10"
                >
                    {quickLoader ? <RiLoader2Line size={20} className="shrink-0 text-purple-400" /> : <RiBarChartFill size={20} className="shrink-0 text-purple-400" />}
                    <span className="flex-1 text-xs font-medium truncate">
                        {quickLoader ? 'Generating Report' : 'Sales Performance'}
                    </span>
                    <RiArrowRightLine size={16} className="opacity-70 transition-transform group-hover:translate-x-0.5" />
                </button>

                <button onClick={RevenueReport}
                    disabled={revenueLoader}
                    type="button"
                    className="group flex  disabled:opacity-60 disabled:cursor-not-allowed w-full items-center gap-4 rounded-lg border border-white/10 bg-white/5 px-3 py-2.5 text-left transition hover:border-white/20 hover:bg-white/10"
                >
                    {revenueLoader ? <RiLoader2Line size={20} className="shrink-0 text-orange-400 animate-spin" /> : <RiBox3Fill size={20} className="shrink-0 text-orange-400" />}

                    <span className="flex-1 text-xs font-medium truncate">
                        {
                            revenueLoader ? "Generating Report" : 'Top Products'
                        }
                    </span>
                    <RiArrowRightLine size={16} className="opacity-70 transition-transform group-hover:translate-x-0.5" />
                </button>

                <button
                    type="button"
                    className="group flex w-full items-center gap-4 rounded-lg border border-white/10 bg-white/5 px-3 py-2.5 text-left transition hover:border-white/20 hover:bg-white/10"
                >
                    <RiPieChart2Fill size={20} className="shrink-0 text-amber-400" />
                    <span className="flex-1 text-xs font-medium truncate">
                        Category Analysis
                    </span>
                    <RiArrowRightLine size={16} className="opacity-70 transition-transform group-hover:translate-x-0.5" />
                </button>

                <button
                    type="button"
                    className="group flex w-full items-center gap-4 rounded-lg border border-white/10 bg-white/5 px-3 py-2.5 text-left transition hover:border-white/20 hover:bg-white/10"
                >
                    <RiStackFill size={20} className="shrink-0 text-sky-400" />
                    <span className="flex-1 text-xs font-medium truncate">
                        Business Summary
                    </span>
                    <RiArrowRightLine size={16} className="opacity-70 transition-transform group-hover:translate-x-0.5" />
                </button>
            </div>
        </div>
    );
}