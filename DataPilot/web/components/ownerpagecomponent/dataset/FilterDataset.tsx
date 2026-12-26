
import { useAppDispatch, useAppSelector } from "@/hooks/reduxHook";
import { setDatasetEndDate, setDatasetStartDate, setDatasetStatus } from "@/store/slice/dataSetSlice";
import { RiCloseLine, RiSearch2Line } from "@remixicon/react";

export default function FilterDataset({ setSearchData, searchData }: { setSearchData: React.Dispatch<React.SetStateAction<string>>, searchData: string }) {
    const dispatch = useAppDispatch()
    const { datasetStatus, datasetEndDate, datasetStartDate } = useAppSelector((state) => state.datasetFilter)
    return (
        <div className="px-4 pb-2 flex items-center justify-between gap-3">

            <div className="flex items-center border border-[#26334B] bg-[#111C33] w-120 rounded-lg px-3 py-2 gap-2 focus-within:border-blue-500/50 transition-colors">
                <RiSearch2Line className="text-gray-400 text-lg shrink-0" />
                <input onChange={(elem) => setSearchData(elem.target.value)}
                    value={searchData}
                    type="text"
                    className="w-full bg-transparent text-sm text-gray-200 outline-none placeholder:text-gray-500"
                    placeholder="Search datasets..."
                />
            </div>

            <div className="flex items-center gap-1 bg-[#111C33] border border-[#26334B] rounded-lg px-2 py-1.5">
                <button onClick={() => { dispatch(setDatasetStatus('All')) }} className={`px-4 py-1.5 text-sm rounded-md ${datasetStatus === 'All' ? 'bg-blue-500/15 text-blue-400' : 'text-gray-400 hover:text-gray-200'}`}>All</button>
                <button onClick={() => { dispatch(setDatasetStatus('COMPLETED')) }} className={`px-4 py-1.5 text-sm rounded-md ${datasetStatus === 'COMPLETED' ? 'bg-blue-500/15 text-blue-400' : 'text-gray-400 hover:text-gray-200'}`}>Completed</button>
                <button onClick={() => { dispatch(setDatasetStatus('FAILED')) }} className={`px-4 py-1.5 text-sm rounded-md ${datasetStatus === 'FAILED' ? 'bg-blue-500/15 text-blue-400' : 'text-gray-400 hover:text-gray-200'}`}>Failed</button>
            </div>
            <div className="flex items-center gap-2 rounded-lg border border-[#26334B] bg-[#111C33] px-3 py-1 text-sm transition-colors hover:border-[#3B4B66]">

                <div className="flex flex-col gap-1">
                    <span className="text-[10px] text-gray-500">From</span>

                    <input
                        onChange={(elem) => {
                            const value = elem.target.value

                            dispatch(setDatasetStartDate(value))

                            if (datasetEndDate && value && datasetEndDate < value) {
                                dispatch(setDatasetEndDate(''))
                            }
                        }}
                        value={datasetStartDate}
                        type="date"
                        className="w-[118px] bg-transparent text-xs text-gray-300 outline-none [color-scheme:dark] cursor-pointer"
                    />
                </div>

                <span className="mt-4 text-gray-600">—</span>

                <div className="flex flex-col gap-1">
                    <span className="text-[10px] text-gray-500">To</span>

                    <input
                        onChange={(elem) => {
                            dispatch(setDatasetEndDate(elem.target.value))
                        }}
                        value={datasetEndDate}
                        min={datasetStartDate || undefined}
                        disabled={datasetStartDate === ''}
                        type="date"
                        className="w-[118px] bg-transparent text-xs text-gray-300 outline-none [color-scheme:dark] cursor-pointer disabled:cursor-not-allowed disabled:opacity-40"
                    />
                </div>
            </div>

            <button disabled={
                datasetEndDate === '' && datasetStartDate === '' && datasetStatus === 'All' && searchData === ''
            }
                onClick={() => {
                    dispatch(setDatasetEndDate(''))
                    dispatch(setDatasetStartDate(''))
                    dispatch(setDatasetStatus('All'))
                    setSearchData('')
                }}
                className="flex h-11 min-w-[140px] items-center disabled:opacity-60 disabled:cursor-not-allowed justify-between gap-2  rounded-lg border border-[#26334B] bg-[#111C33] px-3 text-sm text-gray-300 transition-colors hover:border-blue-500/40 hover:bg-[#17243D] focus:border-blue-500/50 focus:outline-none"
            >
                <RiCloseLine size={16} />
                <span>Reset Filters</span>
            </button>

        </div>
    );
}
