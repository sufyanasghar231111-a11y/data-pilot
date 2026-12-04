"use client"

import { useAppSelector } from "@/hooks/reduxHook"
import {
    RiDatabase2Line,
    RiFileExcel2Line,
    RiCheckboxCircleLine,
    RiFileList3Line,
    RiCalendarLine,
    RiMoneyDollarCircleLine,
    RiInformationLine
} from "@remixicon/react"

export default function DataUpload() {
    const { settingCustomTab } = useAppSelector((state) => state.settingCustomTab)

    const settings = [
        {
            title: "Maximum File Size",
            value: "25 MB",
            icon: RiFileList3Line,
            description: "Maximum allowed size for a single dataset upload."
        },
        {
            title: "Allowed File Format",
            value: "CSV",
            icon: RiFileExcel2Line,
            description: "Supported file format for uploading business datasets."
        },
        {
            title: "Automatic Data Processing",
            value: "Enabled",
            icon: RiCheckboxCircleLine,
            description: "Automatically process datasets after successful upload."
        },
        {
            title: "Duplicate Detection",
            value: "Enabled",
            icon: RiDatabase2Line,
            description: "Detect duplicate records during data processing."
        },
        {
            title: "Missing Values",
            value: "Automatic Handling",
            icon: RiInformationLine,
            description: "Handle missing values during the data cleaning process."
        },
        {
            title: "Date Format",
            value: "YYYY-MM-DD",
            icon: RiCalendarLine,
            description: "Default date format used when interpreting dataset dates."
        },
        {
            title: "Default Currency",
            value: "PKR (₨)",
            icon: RiMoneyDollarCircleLine,
            description: "Default currency used for business revenue and sales."
        }
    ]

    return (
        <>
            {settingCustomTab === "Data & Uploads" && (
                <div className="flex-1 min-w-0 pb-4">

                    <div className="mb-5">
                        <h2 className="text-lg font-semibold text-white">
                            Data & Uploads
                        </h2>
                        <p className="mt-1 text-sm text-gray-400">
                            View your default dataset upload and data processing preferences.
                        </p>
                    </div>

                    <div className="flex flex-col gap-5">

                        <div>
                            <h3 className="mb-3 text-sm font-semibold text-gray-200">
                                Upload Preferences
                            </h3>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                {settings.slice(0, 2).map((item, index) => {
                                    const Icon = item.icon

                                    return (
                                        <div key={index} className="rounded-lg border border-[#26334B] bg-[#0B1426] p-4">
                                            <div className="flex items-center gap-3">
                                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/15 text-blue-400">
                                                    <Icon size={20} />
                                                </div>
                                                <div>
                                                    <p className="text-sm text-gray-400">{item.title}</p>
                                                    <p className="mt-1 text-base font-semibold text-white">{item.value}</p>
                                                </div>
                                            </div>
                                            <p className="mt-3 text-xs text-gray-500">{item.description}</p>
                                        </div>
                                    )
                                })}
                            </div>
                        </div>

                        <div>
                            <h3 className="mb-3 text-sm font-semibold text-gray-200">
                                Data Processing
                            </h3>

                            <div className="overflow-hidden rounded-lg border border-[#26334B]">
                                {settings.slice(2, 5).map((item, index) => {
                                    const Icon = item.icon

                                    return (
                                        <div key={index} className="flex items-center justify-between gap-4 border-b border-[#26334B] bg-[#0B1426] px-4 py-4 last:border-0">
                                            <div className="flex items-center gap-3 min-w-0">
                                                <Icon size={19} className="shrink-0 text-blue-400" />
                                                <div className="min-w-0">
                                                    <p className="text-sm font-medium text-gray-200">{item.title}</p>
                                                    <p className="mt-1 text-xs text-gray-500">{item.description}</p>
                                                </div>
                                            </div>
                                            <span className="shrink-0 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
                                                {item.value}
                                            </span>
                                        </div>
                                    )
                                })}
                            </div>
                        </div>

                        <div>
                            <h3 className="mb-3 text-sm font-semibold text-gray-200">
                                Data Preferences
                            </h3>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                {settings.slice(5).map((item, index) => {
                                    const Icon = item.icon

                                    return (
                                        <div key={index} className="rounded-lg border border-[#26334B] bg-[#0B1426] p-4">
                                            <div className="flex items-center gap-3">
                                                <Icon size={20} className="text-purple-400" />
                                                <div>
                                                    <p className="text-sm text-gray-400">{item.title}</p>
                                                    <p className="mt-1 text-base font-semibold text-white">{item.value}</p>
                                                </div>
                                            </div>
                                            <p className="mt-3 text-xs text-gray-500">{item.description}</p>
                                        </div>
                                    )
                                })}
                            </div>
                        </div>

                        <div className="flex items-start gap-2 rounded-lg border border-blue-500/20 bg-blue-500/5 p-3">
                            <RiInformationLine className="mt-0.5 shrink-0 text-blue-400" size={17} />
                            <p className="text-xs leading-relaxed text-gray-400">
                                These are the default DataPilot settings. Custom configuration will be available in a future update.
                            </p>
                        </div>

                    </div>
                </div>
            )}
        </>
    )
}