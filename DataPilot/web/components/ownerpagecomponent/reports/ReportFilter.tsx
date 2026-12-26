import { useAppDispatch, useAppSelector } from "@/hooks/reduxHook";
import { setReportFormat, setReportSearch, setReportTypeFilter } from "@/store/slice/ReportSlice";
import { RiArrowDownSLine, RiCloseLine, RiSearch2Line } from "@remixicon/react";

export default function ReportFilter() {
    const { reportSearch, reportTypeFilter, reportFormat } = useAppSelector((state) => state.reportFilter)
    const dispatch = useAppDispatch()

    return (
        <div className="flex items-center gap-3 pb-2 ">
            <div className="flex h-10 flex-1 items-center gap-2 rounded-lg border border-[#26334B] bg-[#111C33] px-3 transition-colors focus-within:border-blue-500/50">
                <RiSearch2Line size={18} className="shrink-0 text-gray-400" />
                <input
                    onChange={(elem) => {
                        dispatch(setReportSearch(elem.target.value))
                    }}
                    value={reportSearch}
                    type="text"
                    className="w-full bg-transparent text-sm text-gray-200 outline-none placeholder:text-gray-500"
                    placeholder="Search reports..."
                />
            </div>

            <div className="group relative">
                <button
                    type="button"
                    className="flex h-10 min-w-[140px] items-center justify-between gap-3 rounded-lg border border-[#26334B] bg-[#111C33] px-3 text-sm text-gray-300 transition-colors hover:border-blue-500/40 hover:bg-[#17243D] focus:border-blue-500/50 focus:outline-none"
                >
                    <span>{reportTypeFilter === ''? 'Type':`${reportTypeFilter}`}</span>

                    <RiArrowDownSLine className="h-4 w-4 shrink-0 text-gray-400 transition-transform group-focus-within:rotate-180" />
                </button>
                <div className="absolute right-0 top-full z-50 mt-2 hidden w-48 rounded-lg border border-[#26334B] bg-[#111C33] p-2 shadow-xl shadow-black/30 group-focus-within:block">
                    <p className="px-3 py-2 text-xs font-semibold text-gray-500">
                        SELECT Type
                    </p>

                    {["TEAM", "REVENUE", 'SALES'].map((role) => (
                        <button onClick={() => {
                            dispatch(setReportTypeFilter(role))
                        }}
                            key={role}
                            type="button"
                            className="w-full rounded-md px-3 py-2 text-left text-xs text-gray-300 transition-colors hover:bg-blue-500/10 hover:text-blue-400 focus:bg-blue-500/10 focus:text-blue-400 focus:outline-none">
                            {role}
                        </button>
                    ))}
                </div>
            </div>

            <div className="group relative">
                <button
                    type="button"
                    className="flex h-10 min-w-[140px] items-center justify-between gap-3 rounded-lg border border-[#26334B] bg-[#111C33] px-3 text-sm text-gray-300 transition-colors hover:border-blue-500/40 hover:bg-[#17243D] focus:border-blue-500/50 focus:outline-none"
                >
                    <span>{reportFormat === ''? 'Format':`${reportFormat}`}</span>

                    <RiArrowDownSLine className="h-4 w-4 shrink-0 text-gray-400 transition-transform group-focus-within:rotate-180" />
                </button>


                <div className="absolute right-0 top-full z-50 mt-2 hidden w-48 rounded-lg border border-[#26334B] bg-[#111C33] p-2 shadow-xl shadow-black/30 group-focus-within:block">
                    <p className="px-3 py-2 text-xs font-semibold text-gray-500">
                        Select Format
                    </p>

                    {["PDF", "CSV"].map((status) => (
                        <button onClick={() => { dispatch(setReportFormat(status)) }}
                            key={status}
                            type="button"
                            className="w-full rounded-md px-3 py-2 text-left text-xs text-gray-300 transition-colors hover:bg-blue-500/10 hover:text-blue-400 focus:bg-blue-500/10 focus:text-blue-400 focus:outline-none"
                        >
                            {status}
                        </button>
                    ))}
                </div>
            </div>
            <button disabled={
                reportFormat === '' && reportSearch === '' && reportTypeFilter === ''
            }
                onClick={() => {
                    dispatch(setReportFormat(''))
                    dispatch(setReportSearch(''))
                    dispatch(setReportTypeFilter(''))
                }}
                className="flex h-10 min-w-[140px] items-center disabled:opacity-60 disabled:cursor-not-allowed justify-between gap-3 rounded-lg border border-[#26334B] bg-[#111C33] px-3 text-sm text-gray-300 transition-colors hover:border-blue-500/40 hover:bg-[#17243D] focus:border-blue-500/50 focus:outline-none"
            >
                <RiCloseLine size={16} />
                <span>Reset Filters</span>
            </button>
        </div>
    )
}