"use client"
import { SearchType } from "@/types/searchType";
import { createContext, ReactNode, useContext, useEffect, useRef, useState } from "react";
import { useAuth } from "./authContext";
import { tryCatch } from "@/utils/tryCatch";
import { searchDataApi } from "@/services/frontend/businessApi";
import { useAppDispatch, useAppSelector } from "@/hooks/reduxHook";
import useDebounce from "@/hooks/useDebounce";

type SearchProvider = {
    getSearch: SearchType[],
    searchLoader:boolean
}

export const searchProvider = createContext<SearchProvider | null>(null)
export default function SearchContext({ children }: { children: ReactNode }) {
    const [getSearch, setGetSearch] = useState([])
    const { authReady, user } = useAuth()
    const { singleBusiness } = useAppSelector((state) => state.singleBusiness)
    const { searchInput } = useAppSelector((state) => state.searchInput)
    const { page } = useAppSelector((state) => state.searchModal)
    const [searchLoader, setSearchLoader] = useState(false)

    const search = useDebounce(searchInput, 600)
    const cacheRef = useRef(new Map())
    const request = useRef(0)

    const dispatch = useAppDispatch()

    useEffect(() => {
        if (!authReady || !user) return

        if (search.trim().toLocaleLowerCase().length < 2) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setGetSearch([])
            return
        }
        
        const key = `${search}-page-${page}`

        

        if (cacheRef.current.has(key)) {
            setSearchLoader(true)
            const cache = cacheRef.current.get(key)
            setGetSearch(cache.getSearch)
            setSearchLoader(false)
            return
        }

        setSearchLoader(true)
        
        async function searchData() {
            setSearchLoader(true)
            const businessId = singleBusiness?.id ?? ''
            const [res, error] = await tryCatch(searchDataApi(search, businessId, page))


            if (error) {
                console.log(error)
                setSearchLoader(false)
            }

            setGetSearch(res?.data.searchData)

            cacheRef.current.set(key, {
                getSearch: res?.data.searchData
            })

            setSearchLoader(false)
        }

        searchData()

    }, [authReady, page, search, singleBusiness?.id, user])

    return (
        <searchProvider.Provider value={{ getSearch, searchLoader }}>
            {children}
        </searchProvider.Provider>
    )
}

export const useSearch = () => {
    const context = useContext(searchProvider)

    if (!context) {
        throw new Error('searchProvider must be inside useSearch')
    }

    return context
}