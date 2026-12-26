
import { usePreference } from "@/contexts/OwnerSettingContext";
import { useAppDispatch, useAppSelector } from "@/hooks/reduxHook";
import { deleteReportThunk, reportThunk } from "@/store/thunk/reportThunk";
import { GetReport } from "@/types/reportType";
import { RiDeleteBinLine, RiDownloadLine, RiEyeLine, RiLoader2Line, RiLoaderLine } from "@remixicon/react";

export default function ReportMoreDetail({ reportId, report }: { reportId: string | null, report: GetReport }) {
    const dispatch = useAppDispatch()
    const { deleteLoading } = useAppSelector((state) => state.deleteReport)
    const { downloadReport, viewReport, loadingView } = usePreference()
    const { singleBusiness } = useAppSelector((state) => state.singleBusiness)

    async function deleteReport() {
        if (!singleBusiness?.id) return
        await dispatch(deleteReportThunk(report.id))
        await dispatch(reportThunk({ businessId: singleBusiness.id, page: 1 }))
    }

    return (
        <>
            {
                reportId === report.id && (
                    <div className="absolute right-full top-0 mr-2 w-40 rounded-lg border border-[#26334B] bg-[#111C34] p-1 shadow-xl z-50">

                        <button disabled={loadingView || report.status === 'FAILED'} onClick={(e) => {
                            e.stopPropagation()
                            viewReport(report.id, report.format, report.reportName)
                        }} className="flex w-full disabled:opacity-50 disabled:cursor-not-allowed items-center gap-2 rounded-md px-3 py-2 text-sm text-gray-300 hover:bg-white/5">
                            {loadingView ? <RiLoader2Line className=" animate-spin" size={20} /> : <RiEyeLine size={20} />}
                            View Details
                        </button>

                        <button disabled={report.status === 'FAILED'} onClick={(e) => {
                            downloadReport(report.id, report.format, report.reportName)
                            e.stopPropagation()
                        }} className="flex w-full items-center gap-2 disabled:opacity-65 disabled:cursor-not-allowed rounded-md px-3 py-2 text-sm text-gray-300 hover:bg-white/5">
                            <RiDownloadLine size={20} />
                            Download
                        </button>

                        <button disabled={deleteLoading} onClick={(e) => {
                            deleteReport()
                            e.stopPropagation()
                        }} className="flex w-full items-center gap-2 rounded-md disabled:opacity-65 disabled:cursor-not-allowed px-3 py-2 text-sm text-red-400 hover:bg-red-500/10">
                            {
                                deleteLoading ? <RiLoader2Line size={20} className=" animate-spin" /> : <RiDeleteBinLine size={20} />
                            }
                            {
                                deleteLoading ? "Deleting" : 'Delete'
                            }
                        </button>

                    </div>
                )
            }
        </>

    )
}