"use client"
import { useAppSelector } from "@/hooks/reduxHook"

export default function AnalyticHeader() {
    const { singleBusiness } = useAppSelector((state) => state.singleBusiness)
    return (
        <div className="pt-20 px-5">
            <div className=" flex items-center justify-between">
                <div>
                    <h1 className="text-xl font-semibold">Business Analytics</h1>
                    <h1 className="text-sm text-gray-400">Explore {singleBusiness?.name} performance and sales insights</h1>
                </div>
            </div>
        </div>
    )
}