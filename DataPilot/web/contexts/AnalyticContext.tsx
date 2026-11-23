"use client"

import { analyticStatApi } from "@/services/frontend/analyticApi";
import { tryCatch } from "@/utils/tryCatch";
import { createContext, ReactNode, useContext, useEffect, useState } from "react";
import { useAuth } from "./authContext";

type StatType = {
    totalReport: number,
    totalReportPercentage: number,
    compareAnalyst: number,
    compareBusiness: number
}

type AnalyticType = {
    statData: StatType
}
export const analyticProvider = createContext<AnalyticType | null>(null)
export default function AnalyticContext({ children }: { children: ReactNode }) {

    const [statData, setStatData] = useState<StatType>({
        totalReport: 0,
        totalReportPercentage: 0,
        compareAnalyst: 0,
        compareBusiness: 0
    })

    const { user, authReady } = useAuth()

    async function AnalyticType() {
        const [res, error] = await tryCatch(analyticStatApi())

        if (error) {
            console.log(error);
            return
        }

        setStatData({
            totalReport: res?.data.totalReport,
            totalReportPercentage: res?.data.totalReportPercentage,
            compareAnalyst: res?.data.compareAnalyst,
            compareBusiness: res?.data.compareBusiness
        })

    }

    useEffect(() => {
        if (!authReady || user?.role !== 'BUSINESS_OWNER') return

        // eslint-disable-next-line react-hooks/set-state-in-effect
        AnalyticType()

    }, [authReady, user?.role])

    return (
        <analyticProvider.Provider value={{ statData }}>
            {children}
        </analyticProvider.Provider>
    )
}

export function useAnalytic() {
    const context = useContext(analyticProvider)

    if (!context) {
        throw new Error('analyticProvider must inside useAnalytic')
    }

    return context
}