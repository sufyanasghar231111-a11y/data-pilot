"use client"
import { RiArrowUpLongLine, RiEqualLine } from "@remixicon/react";
import StatData from "./StatData";

export default function BusinessStat() {
    const data = StatData()
    return (
        <div className="p-4 flex items-center gap-3">
            {
                data.map((elem, index) => {
                    const Icon = elem.icon
                    return <div
                        key={index}
                        className="group w-full max-w-[280px] rounded-xl border border-[#26334B] bg-[#111C33] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:shadow-lg hover:shadow-indigo-500/5"
                    >
                        <div className="flex items-center gap-3">
                            <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg ${elem.color}`}>
                                <Icon
                                    size={22}
                                    className="transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110"
                                />
                            </div>

                            <div className="min-w-0">
                                <p className="text-sm font-medium text-slate-400">
                                    {elem.name}
                                </p>

                                <h1 className="text-2xl font-semibold tracking-tight text-white">
                                    {elem.value.toLocaleString()}
                                </h1>
                            </div>
                        </div>

                        <div className="mt-4 flex items-center gap-2 border-t border-[#26334B] pt-3">
                            <div className={`flex shrink-0 items-center gap-1 rounded-full ${elem.new > 0 ? 'text-green-500 bg-green-500/10' : elem.new === 0 ? 'text-gray-500 bg-gray-500/10' : 'text-red-500 bg-red-500/10'} px-2 py-1 `}>
                                {
                                    elem.new > 0 ? <RiArrowUpLongLine size={14} /> : <RiEqualLine size={14} />
                                }
                                
                                <span className="text-xs font-semibold">
                                    {elem.new}
                                </span>
                            </div>

                            <span className="text-xs text-slate-400">
                                {elem.thisMonth}
                            </span>
                        </div>
                    </div>

                })
            }

        </div>

    )
}