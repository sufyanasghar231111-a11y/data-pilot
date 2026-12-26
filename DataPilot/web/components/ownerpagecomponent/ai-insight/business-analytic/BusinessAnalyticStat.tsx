"use client"
import { RiArrowUpLongLine, RiEqualLine } from "@remixicon/react";
import StatData from "./StatData";
import CountUp from "react-countup";

export default function BusinessAnalyticStat() {
    const data = StatData()
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3  pt-2 pb-2">
            {data.map((elem, index) => {
                const Icon = elem.icon;

                return (
                    <div
                        key={index}
                        className="w-full min-h-[145px] rounded-xl border border-[#26334B] bg-[#111C33] p-4 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:shadow-lg hover:shadow-blue-500/5 group"
                    >
                        <div className="flex items-center gap-3">
                            <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg ${elem.color}`}>
                                <Icon size={22}
                                    className="transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110"
                                />
                            </div>

                            <div className="min-w-0">
                                <p className="text-sm font-medium text-slate-400 truncate">
                                    {elem.name}
                                </p>

                                <h1 className="text-2xl font-semibold tracking-tight text-white">
                                    <CountUp
                                        start={0}
                                        end={elem.value}
                                        duration={2}
                                    />
                                </h1>
                            </div>
                        </div>

                        <div className="mt-4 flex items-center gap-2 border-t border-[#26334B] pt-3">
                            <div className={`flex shrink-0 items-center gap-1 rounded-full px-2 py-1 ${elem.vsLastMonth > 0
                                ? "text-green-400 bg-green-500/10"
                                : elem.vsLastMonth < 0
                                    ? "text-red-400 bg-red-500/10"
                                    : "text-gray-400 bg-gray-500/10"
                                }`}>
                                {elem.vsLastMonth === 0 ? (
                                    <RiEqualLine size={14} />
                                ) : (
                                    <RiArrowUpLongLine
                                        size={14}
                                        className={elem.vsLastMonth < 0 ? "-rotate-180" : ""}
                                    />
                                )}

                                <span className="text-xs font-semibold">
                                    {Math.abs(elem.vsLastMonth)}%
                                </span>
                            </div>

                            <span className="text-xs text-slate-400">
                                vs last month
                            </span>
                        </div>
                    </div>
                );
            })}
        </div>
    )
}