"use client"
import { RiDownload2Line, RiFileChartLine, RiMoreLine } from "@remixicon/react";
import FilterDataset from "./FilterDataset";
import { useAppDispatch, useAppSelector } from "@/hooks/reduxHook";
import { useAuth } from "@/contexts/authContext";
import { useEffect, useRef, useState } from "react";
import { getDatasetThunk } from "@/store/thunk/datasetThunk";
import { statusConfig } from "@/types/dataSetType";
import { MinHour, TimeAgo } from "@/utils/Time";

export default function DataSetAllDetail() {
    const { getDataSet, loadingMore, hasMore } = useAppSelector((state) => state.getDataset)
    const { singleBusiness } = useAppSelector((state) => state.singleBusiness)
    const { user, authReady } = useAuth()
    const dispatch = useAppDispatch()
    const { datasetPage, datasetStatus, datasetEndDate, datasetStartDate } = useAppSelector((state) => state.datasetFilter)
    const [searchData, setSearchData] = useState('')

    const data = searchData.trim().toLocaleLowerCase()

    const filterData = getDataSet?.getDataSet.filter(elem => elem.fileName.toLocaleLowerCase().includes(data)
        || elem.status.toLocaleLowerCase().includes(data)
    )

    const observerRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        if (!singleBusiness?.id || !hasMore || !observerRef.current || loadingMore || !authReady) return

        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                dispatch(getDatasetThunk({ businessId: singleBusiness?.id, page: datasetPage + 1, status: datasetStatus, startDate: datasetStartDate, endDate: datasetEndDate }))
            }
        },
            {
                threshold: 0.1
            }
        )

        observer.observe(observerRef.current)

        return () => observer.disconnect()

    }, [authReady, datasetEndDate, datasetPage, datasetStartDate, datasetStatus, dispatch, hasMore, loadingMore, singleBusiness?.id])

    useEffect(() => {
        if (!authReady || !user || !singleBusiness?.id) return

        dispatch(getDatasetThunk({ businessId: singleBusiness?.id, page: 1, status: datasetStatus, startDate: datasetStartDate, endDate: datasetEndDate }))

    }, [authReady, datasetEndDate, datasetStartDate, datasetStatus, dispatch, singleBusiness, user])

    return (
        <div className="bg-[#0B1224] pb-3">
            <FilterDataset searchData={searchData} setSearchData={setSearchData} />
            <div className="px-4 rounded-md card pt-3 mx-3 ">

                <div className="grid grid-cols-[2fr_2fr_1.6fr_1fr_1fr_1.8fr_2fr_1.8fr] items-center justify-center border-b border-[#26334B] pb-3 text-xs font-medium text-gray-400">
                    <div>Dataset</div>
                    <div>Uploaded By</div>
                    <div>Status</div>
                    <div>Row</div>
                    <div>Columns</div>
                    <div>Data Quality</div>
                    <div>Uploaded On</div>
                    <div className="flex items-center justify-center">Actions</div>
                </div>

                {
                    (filterData?.length || 0) > 0 ? (
                        getDataSet?.getDataSet.map((elem) => {
                            const status = statusConfig[elem.status]
                            const Icon = status.icon
                            return <div key={elem.id} className="grid grid-cols-[2fr_2fr_1.5fr_1fr_1fr_1.8fr_2fr_1.8fr] items-center border-b border-[#26334B] py-2 text-sm text-gray-300 hover:bg-[#151F35] transition-colors">

                                <div className="flex items-center gap-3">
                                    <RiFileChartLine className="text-green-500 text-xl shrink-0" />
                                    <div>
                                        <h1 className="text-gray-200 font-medium truncate w-25">{elem.fileName}</h1>
                                        <h1 className="text-xs text-gray-500 mt-1">{(elem.fileSize || 0) >= 1024 * 1024 ? `${((elem.fileSize || 0) / 1024 * 1024).toFixed(2)} MB` : `${((elem.fileSize || 0) / 1024).toFixed(2)} KB`}</h1>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div>
                                        <h1 className="text-gray-200 font-medium">{elem.user.username}</h1>
                                        <h1 className="text-xs text-gray-500 mt-1">{elem.user.role}</h1>
                                    </div>
                                </div>

                                <div className={`flex items-center gap-2 w-fit px-3 py-1 rounded-full ${status.badge} text-[10px] font-medium `}>
                                    <Icon size={18} className={`${status.iconColor}`} /> {elem.status}
                                </div>

                                <div>{elem.totalRows}</div>
                                <div>8</div>

                                <div>
                                    <h1 className="mb-2 text-gray-300">98%</h1>
                                    <div className="w-28 h-1.5 rounded-full bg-gray-700 overflow-hidden">
                                        <div className="w-[98%] h-full bg-green-500 rounded-full"></div>
                                    </div>
                                </div>

                                <div className="flex items-center gap-2 text-xs text-gray-400">
                                    <h1><TimeAgo time={elem.createdAt} timeZone={user?.timeZone || 'Asia/Karachi'} dateFormat={user?.dateFormat ?? 'YYYY-MM-DD'} /></h1>
                                    <span className="w-1 h-1 rounded-full bg-gray-500"></span>
                                    <h1><MinHour time={elem.createdAt} timeZone={user?.timeZone ?? 'Asia/Karachi'} /></h1>
                                </div>

                                <div className="flex items-center gap-3 text-gray-400 justify-center">
                                    <RiDownload2Line className="text-lg cursor-pointer hover:text-blue-400 transition-colors" />
                                    <RiMoreLine className="text-lg cursor-pointer hover:text-gray-200 transition-colors" />
                                </div>
                            </div>
                        })
                    ) : (
                        <div className="text-sm text-gray-500 flex items-center justify-center py-3">
                            No DataSet...
                        </div>
                    )
                }
                <div ref={observerRef} className="text-gray-500 text-xs py-4">
                    {
                        loadingMore && (
                            <div className="flex items-center justify-center">
                                Loading More
                            </div>
                        )
                    }

                    {
                        !hasMore && (getDataSet?.getDataSet.length || 0) > 0 && (
                            <div className="flex items-center justify-center">
                                Reach Limit
                            </div>
                        )
                    }
                </div>

            </div>
        </div>
    )
}
