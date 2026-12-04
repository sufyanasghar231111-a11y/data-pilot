"use client"
import { RiBuildingLine, RiUserLine } from "@remixicon/react";
import { useState } from "react";
import AccountSetting from "./AccountSetting";
import BusinessAccess from "./BusinessAccess";

export default function SettingFilterContent() {
    const [customTab, setCustomTab] = useState('Account')
    const tabs = [
        {
            name: "Account",
            icon: RiUserLine,
        },
        {
            name: "Business Access",
            icon: RiBuildingLine,
        },
    ];

    return (
        <div className="px-4 pt-34 bg-[#0B1224]">
            <div className="border-b flex items-center gap-1 border-gray-700 fixed w-[78%] bg-[#0B1224]">
                {tabs.map((tab, index) => {
                    const Icon = tab.icon;

                    return (
                        <button onClick={() => { setCustomTab(tab.name) }}
                            key={index}
                            className={`flex items-center gap-2.5 px-4 py-2 rounded-t-md border-b text-sm transition ${customTab === tab.name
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
            <div className="pt-10 ">

                {
                    customTab === 'Account' && (
                        <AccountSetting />
                    )
                }
                {
                    customTab === 'Business Access' && (
                        <BusinessAccess />
                    )
                }
            </div>
        </div>
    )
}