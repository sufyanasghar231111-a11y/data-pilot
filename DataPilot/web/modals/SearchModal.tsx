"use client"
import BusinessSearch from "@/components/searchComponent/BusinessSearch"
import DataSetSearch from "@/components/searchComponent/DataSetSearch"
import EmptySearch from "@/components/searchComponent/EmptySearch"
import MemberSearch from "@/components/searchComponent/MemberSearch"
import NotFound from "@/components/searchComponent/NotFound"
import ReportSearch from "@/components/searchComponent/ReportSearch"
import { useSearch } from "@/contexts/SearchContext"
import { useAppDispatch, useAppSelector } from "@/hooks/reduxHook"
import { setSearchInput } from "@/store/slice/businessSlice"
import { setSearchModal } from "@/store/slice/searchSlice"
import { useRouter } from "next/navigation"
import { useEffect } from "react"

export default function SearchModal() {
    const dispatch = useAppDispatch()
    const { searchModal } = useAppSelector((state) => state.searchModal)
    const { getSearch, searchLoader } = useSearch()
    const { searchInput } = useAppSelector((state) => state.searchInput)
    const { singleBusiness } = useAppSelector((state) => state.singleBusiness)

    const router = useRouter()

    function handleClick(id: string) {
        if (searchInput === '') return
        dispatch(setSearchInput(''))
        dispatch(setSearchModal(false))
        if (singleBusiness?.id) {
            router.push(`/owner/business/${singleBusiness.id}/search?search=${encodeURIComponent(searchInput)}&selected=${encodeURIComponent(id)}`)
        }
        else {
            router.push(`/owner/search?search=${encodeURIComponent(searchInput)}&selected=${encodeURIComponent(id)}`)
        }
    }

    useEffect(()=>{
        if(searchInput.length > 0){
            dispatch(setSearchModal(true))
        }
    },[dispatch, searchInput.length])

    return (
        <>
            {
                searchModal && (
                    <>
                        <div onClick={() => { dispatch(setSearchModal(false)) }} className="w-full h-full inset-0 fixed  bg-black/20 z-[200]" />

                        <div className="w-[410px] max-w-[calc(100%-32px)] max-h-80 overflow-auto custom-scrollbar  fixed top-14.5 left-73 rounded-md  z-[201] px-2 py-3 text-gray-200 bg-[#111C33] border border-[#26334B] shadow-2xl">
                            {
                                searchLoader && (
                                    <div className="space-y-3 animate-pulse">

                                        {[1, 2, 3, 4].map((item) => (
                                            <div
                                                key={item}
                                                className="flex items-center justify-between p-2.5 rounded-xl bg-[#111C33] border border-[#26334B]/50"
                                            >
                                                <div className="flex items-center gap-3">
                                                    <div className="w-10 h-10 rounded-lg bg-slate-700/60" />

                                                    <div className="space-y-2">
                                                        <div className="h-3 w-32 bg-slate-700/60 rounded" />
                                                        <div className="h-2 w-48 bg-slate-700/40 rounded" />
                                                    </div>
                                                </div>

                                                <div className="h-5 w-5 rounded-full bg-slate-700/50" />
                                            </div>
                                        ))}

                                    </div>
                                )
                            }
                            <div className="flex flex-col">
                                {
                                    searchInput.trim().length >= 1 && !searchLoader ? (
                                        getSearch?.map((elem) => {

                                            return <div key={elem.id} onClick={() => { handleClick(elem.id) }}>
                                                {
                                                    elem.types === 'business' && (
                                                        <div key={elem.id}>
                                                            <BusinessSearch elem={elem} />
                                                        </div>
                                                    )
                                                }
                                                {
                                                    elem.types === 'report' && (
                                                        <div key={elem.id}>
                                                            <ReportSearch elem={elem} />
                                                        </div>
                                                    )
                                                }
                                                {
                                                    elem.types === 'dataset' && (
                                                        <div key={elem.id}>
                                                            <DataSetSearch elem={elem} />
                                                        </div>
                                                    )
                                                }
                                                {
                                                    elem.types === 'businessMember' && (
                                                        <div key={elem.id}>
                                                            <MemberSearch elem={elem} />
                                                        </div>
                                                    )
                                                }
                                            </div>
                                        })
                                    ) : searchLoader ? (
                                        <div></div>
                                    ) : (
                                        <EmptySearch />
                                    )
                                }
                                {
                                    searchInput.trim() !== '' && !searchLoader && getSearch?.length === 0 && searchInput.trim().length > 2 && (
                                        <NotFound />
                                    )
                                }
                            </div>
                        </div>
                    </>
                )
            }
        </>
    )
}