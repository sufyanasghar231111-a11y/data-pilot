"use client"
import { useAuth } from "@/contexts/authContext"
import { useAppSelector } from "@/hooks/reduxHook"
import { searchDataApi } from "@/services/frontend/businessApi"
import { SearchType } from "@/types/searchType"
import { tryCatch } from "@/utils/tryCatch"
import { useSearchParams } from "next/navigation"
import { useEffect, useState } from "react"
import BusinessSearchResult from "./BusinessSearchResult"
import DataSetSearchResult from "./DataSetSearchResult"
import ReportSearchResult from "./ReportSearchResult"
import MemberSearchResult from "./MemberSearchResult"

export default function SearchResult() {

    const searchParams = useSearchParams()
    const selected = searchParams.get('selected')
    const { singleBusiness } = useAppSelector((state) => state.singleBusiness)
    const search = searchParams.get('search')
    const [result, setResult] = useState<SearchType[]>([])

    const { user, authReady } = useAuth()
    const { page } = useAppSelector((state) => state.searchModal)


    useEffect(() => {
        if (!authReady || !user) return
        const businessId = singleBusiness?.id ?? ''

        async function SearchResult() {
            const [res, error] = await tryCatch(searchDataApi(String(search), businessId, page))

            if (error) {
                console.log(error);
            }

            setResult(res?.data.searchData)
        }

        SearchResult()

    }, [authReady, page, search, singleBusiness?.id, user])

    const filterResult = result ? [
        ...(result.filter(elem => elem.id === selected)),
        ...(result.filter(elem => elem.id !== selected))

    ] : result

    return (
        <div className="pt-20 flex flex-col px-3 gap-2 bg-[#0B1224] pb-3">
            {
                filterResult.map((elem) => {
                    return <div key={elem.id}>
                        {
                            elem.types === 'business' && (
                                <BusinessSearchResult elem={elem} selected={String(selected)} />
                            )
                        }
                        {
                            elem.types === 'report' && (
                                <ReportSearchResult elem={elem} selected={String(selected)} />
                            )
                        }
                        {
                            elem.types === 'dataset' && (
                                <DataSetSearchResult elem={elem} selected={String(selected)} />
                            )
                        }
                        {
                            elem.types === 'businessMember' && (
                                <MemberSearchResult elem={elem} selected={String(selected)} />
                            )
                        }
                    </div>
                })
            }
        </div>
    )
}