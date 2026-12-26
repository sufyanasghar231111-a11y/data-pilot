"use client"
import { useAppDispatch, useAppSelector } from "@/hooks/reduxHook";
import { setAiCustomTab } from "@/store/slice/businessSlice";
import {
    RiSparkling2Line,
    RiBarChartBoxLine,
    RiShieldCheckLine,
    RiLightbulbLine,
} from "@remixicon/react";
import AiInsight from "./AiInsight";
import BusinessAnalytic from "./BusinessAnalytic";
import DataQuality from "./DataQuality";
import Recommendations from "./Recommendations";

export default function AiCustomTab() {

    const tabs = [
        {
            name: "AI Insights",
            icon: RiSparkling2Line,
        },
        {
            name: "Business Analytics",
            icon: RiBarChartBoxLine,
        },
        {
            name: "Data Quality",
            icon: RiShieldCheckLine,
        },
        {
            name: "Recommendations",
            icon: RiLightbulbLine,
        }
    ];

    const { aiCustomTab } = useAppSelector((state) => state.aiCustomTab)
    const dispatch = useAppDispatch()

    return (
        <div className="px-4 pt-32 bg-[#0B1224]">
            <div className="border-b pt-4 flex items-center gap-1 border-gray-700 fixed w-[78%] bg-[#0B1224]">
                {tabs.map((tab, index) => {
                    const Icon = tab.icon;

                    return (
                        <button onClick={() => { dispatch(setAiCustomTab(tab.name)) }}
                            key={index}
                            className={`flex items-center gap-2.5 px-4 py-2 rounded-t-md border-b text-sm transition ${aiCustomTab === tab.name
                                ? "bg-blue-500/30 border-blue-500 text-blue-400"
                                : "border-transparent text-gray-400 hover:text-gray-200 hover:bg-[#111A34]"
                                }`}
                        >
                            <Icon size={18} />
                            {tab.name}
                        </button>
                    );
                })}
            </div>
            <div className='pt-14'>
                {
                    aiCustomTab === 'AI Insights' && (
                        <AiInsight />
                    )
                }
                {
                    aiCustomTab === 'Business Analytics' && (
                        <BusinessAnalytic />
                    )
                }
                {
                    aiCustomTab === 'Data Quality' && (
                        <DataQuality />
                    )
                }
                {
                    aiCustomTab === 'Recommendations' && (
                        <Recommendations />
                    )
                }
            </div>
        </div>
    )
}