"use client"
import { useAuth } from "@/contexts/authContext"
import { usePreference } from "@/contexts/OwnerSettingContext"
import { useAppDispatch, useAppSelector } from "@/hooks/reduxHook"
import { setFormat, setOpenModal, setReportName, setReportStatus, setReportType } from "@/store/slice/ReportSlice"
import { generateReportThunk, reportStatusThunk } from "@/store/thunk/reportThunk"
import { RiCheckboxCircleFill, RiCloseCircleFill, RiLoader4Line } from "@remixicon/react"
import { useEffect, useState } from "react"

export default function ReportGenerateModal() {
    const dispatch = useAppDispatch()
    const { singleBusiness } = useAppSelector((state) => state.singleBusiness)
    const { authReady, user } = useAuth()
    const { reportName, reportType, format, openModal } = useAppSelector((state) => state.inputField)
    const { generateLoading, reportStatus } = useAppSelector((state) => state.generateReport)
    const { reportId, setReportId } = usePreference()

    async function generateReport() {
        if (!singleBusiness?.id) return
        const report = await dispatch(generateReportThunk({ businessId: singleBusiness?.id, reportName, reportType, format })).unwrap()
        setReportId(report.id)
    }

    useEffect(() => {
        if (!authReady || !user || !reportId) return

        // eslint-disable-next-line prefer-const
        let interval: ReturnType<typeof setInterval>;
        const checkStatus = async () => {
            const report = await dispatch(reportStatusThunk(reportId)).unwrap()

            if (report?.status === 'COMPLETED'
                || report?.status === 'FAILED') {
                clearInterval(interval)
                setReportId(null)
            }
        }

        checkStatus()

        interval = setInterval(checkStatus, 2000)

        return () => {
            clearInterval(interval)
            dispatch(setOpenModal(false))
            dispatch(setReportStatus(''))
        }

    }, [authReady, dispatch, reportId, setReportId, user])


    return (
        <>
            {
                openModal && (
                    <>
                        <div onClick={() => { dispatch(setOpenModal(false)) }} className="w-full h-full inset-0 fixed bg-black/60 backdrop-blur-sm z-[300]" />

                        <div className="w-[410px] max-w-[calc(100%-32px)] max-h-[90vh] overflow-y-auto fixed top-1/2 left-1/2 rounded-2xl -translate-x-1/2 -translate-y-1/2 z-[301] p-5 text-gray-200 bg-[#111C33] border border-[#26334B] shadow-2xl">

                            <div className="flex items-start justify-between mb-4">
                                <div>
                                    <h2 className="text-lg font-semibold text-white">
                                        Generate Report
                                    </h2>
                                    <p className="text-xs text-gray-400 mt-1">
                                        Create a new business report
                                    </p>
                                </div>
                                <button onClick={() => dispatch(setOpenModal(false))} className="text-gray-400 hover:text-white text-xl">
                                    ×
                                </button>
                            </div>

                            <div className="mb-3">
                                <label className="block text-xs font-medium mb-1.5 text-gray-300">
                                    Report Name
                                </label>
                                <input
                                    onChange={(elem) => dispatch(setReportName(elem.target.value))}
                                    value={reportName}
                                    type="text"
                                    placeholder="e.g. Monthly Team Performance"
                                    className="w-full h-10 px-3 rounded-lg bg-[#0B1224] border border-[#26334B] text-sm text-white placeholder:text-gray-500 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/15 transition"
                                />
                            </div>

                            <div className="mb-3">
                                <label className="block text-xs font-medium mb-1.5 text-gray-300">
                                    Report Type
                                </label>
                                <select
                                    onChange={(elem) => dispatch(setReportType(elem.target.value))}
                                    value={reportType}
                                    className="w-full h-10 px-3 rounded-lg bg-[#0B1224] border border-[#26334B] text-sm text-gray-300 outline-none cursor-pointer focus:border-blue-500 focus:ring-2 focus:ring-blue-500/15 transition [&>option]:bg-[#111C33] [&>option]:text-gray-200 [&>option:checked]:bg-blue-600"
                                >
                                    <option value="" disabled>Select report type</option>
                                    <option value="SALES">Sales Report</option>
                                    <option value="REVENUE">Revenue Report</option>
                                    <option value="TEAM">Team Report</option>
                                </select>
                            </div>

                            {/* Date Range */}
                            <div className="mb-3">
                                <label className="block text-xs font-medium mb-1.5 text-gray-300">
                                    Date Range
                                </label>

                                <div className="grid grid-cols-2 gap-3">
                                    <div>
                                        <label className="block text-[11px] text-gray-400 mb-1.5">
                                            Start Date
                                        </label>
                                        <input
                                            type="date"
                                            className="w-full h-10 px-2 rounded-lg bg-[#0B1224] border border-[#26334B] text-[11px] text-gray-300 outline-none cursor-pointer focus:border-blue-500 focus:ring-2 focus:ring-blue-500/15 transition [color-scheme:dark]"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-[11px] text-gray-400 mb-1.5">
                                            End Date
                                        </label>
                                        <input
                                            type="date"
                                            className="w-full h-10 px-2 rounded-lg bg-[#0B1224] border border-[#26334B] text-[11px] text-gray-300 outline-none cursor-pointer focus:border-blue-500 focus:ring-2 focus:ring-blue-500/15 transition [color-scheme:dark]"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="mb-4">
                                <label className="block text-xs font-medium mb-1.5 text-gray-300">
                                    Export Format
                                </label>
                                <select
                                    onChange={(elem) => dispatch(setFormat(elem.target.value))}
                                    value={format}
                                    className="w-full h-10 px-3 rounded-lg bg-[#0B1224] border border-[#26334B] text-sm text-gray-300 outline-none cursor-pointer focus:border-blue-500 focus:ring-2 focus:ring-blue-500/15 transition [&>option]:bg-[#111C33] [&>option]:text-gray-200 [&>option:checked]:bg-blue-600"
                                >
                                    <option value="" disabled>Select export format</option>
                                    <option value="PDF">PDF</option>
                                    <option value="CSV">CSV</option>
                                </select>
                            </div>

                            <div className="mb-2">
                                {reportStatus && (
                                    <div className={`flex items-center gap-3 rounded-xl px-3 py-2.5 border transition-all duration-300
                ${reportStatus === 'Generating'
                                            ? 'bg-blue-500/10 border-blue-500/20 text-blue-400'
                                            : reportStatus === 'Successful'
                                                ? 'bg-green-500/10 border-green-500/20 text-green-400'
                                                : 'bg-red-500/10 border-red-500/20 text-red-400'
                                        }`}
                                    >
                                        {reportStatus === 'Generating' && <RiLoader4Line className="text-xl animate-spin" />}
                                        {reportStatus === 'Successful' && <RiCheckboxCircleFill className="text-xl animate-[successPop_0.5s_ease-out]" />}
                                        {reportStatus === 'Failed' && <RiCloseCircleFill className="text-xl animate-[successPop_0.5s_ease-out]" />}

                                        <div>
                                            <p className="text-xs font-semibold">
                                                {reportStatus === 'Generating'
                                                    ? 'Generating your report'
                                                    : reportStatus === 'Successful'
                                                        ? 'Report generated successfully!'
                                                        : 'Report generation failed'}
                                            </p>
                                            <p className="text-[11px] opacity-70 mt-0.5">
                                                {reportStatus === 'Generating'
                                                    ? 'Please wait while we prepare your file...'
                                                    : reportStatus === 'Successful'
                                                        ? 'Your report is ready to download.'
                                                        : 'Something went wrong. Please try again.'}
                                            </p>
                                        </div>
                                    </div>
                                )}
                            </div>

                            <div className="flex items-center gap-3">
                                <button
                                    onClick={() => dispatch(setOpenModal(false))}
                                    className="flex-1 h-10 rounded-lg border border-[#26334B] text-gray-300 text-xs font-medium hover:bg-[#1A2944] transition"
                                >
                                    Cancel
                                </button>

                                <button
                                    disabled={generateLoading}
                                    onClick={generateReport}
                                    className="flex-1 h-10 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-medium transition shadow-lg shadow-blue-600/20 disabled:opacity-70 disabled:cursor-not-allowed"
                                >
                                    {generateLoading ? 'Generating Report...' : 'Generate Report'}
                                </button>
                            </div>

                        </div>
                    </>
                )
            }

        </>
    )
}
