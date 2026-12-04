"use client"
import { useAppDispatch, useAppSelector } from "@/hooks/reduxHook";
import { setSettingCustomTab } from "@/store/slice/settingSlice";
import {
    RiSettings3Line,
    RiBuilding2Line,
    RiDatabase2Line
} from "@remixicon/react";

const tabs = [
    { name: "General", icon: RiSettings3Line },
    { name: "Business Profile", icon: RiBuilding2Line },
    { name: "Data & Uploads", icon: RiDatabase2Line },
];

export default function SettingLeftSide() {
    const { settingCustomTab } = useAppSelector((state) => state.settingCustomTab)
    const dispatch = useAppDispatch()
    return (
        <div className="w-[23%] pt-8 p-3 fixed">

            <div className="flex flex-col gap-1">
                {tabs.map((tab, index) => {
                    const Icon = tab.icon;

                    return (
                        <button onClick={() => { dispatch(setSettingCustomTab(tab.name)) }}
                            key={index}
                            className={`flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition-colors ${settingCustomTab === tab.name
                                ? "bg-blue-500/15 text-blue-400"
                                : "text-gray-400 hover:bg-[#1A2942] hover:text-gray-200"
                                }`}
                        >
                            <Icon size={19} />
                            {tab.name}
                        </button>
                    );
                })}
            </div>
        </div>
    );
}