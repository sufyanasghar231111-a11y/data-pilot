import { RiArrowUpLongLine, RiEqualLine } from "@remixicon/react";
import StatData from "./StatData";

export default function AiInsightStat() {
    const data = StatData()
    return (
        <div className="flex  gap-3  pt-3 pb-2">
            {data.map((elem, index) => {
                const Icon = elem.icon;

                return (
                    <div
                        key={index}
                        className="w-full  rounded-xl border border-[#26334B] bg-[#111C33] p-4 flex flex-col justify-between transition-colors duration-200 hover:border-blue-500/30"
                    >
                        <div className="flex items-center gap-3">
                            <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg ${elem.color}`}>
                                <Icon size={22} />
                            </div>

                            <div className="min-w-0">
                                <p className="text-sm font-medium text-slate-400 pb-1 truncate">
                                    {elem.name}
                                </p>

                                <h1 className="text-md font-semibold leading-4.5  text-white">
                                    {elem.value.toLocaleString()}
                                </h1>
                            </div>
                        </div>

                        <div className="mt-1 flex items-center gap-2 border-t border-[#26334B] pt-3">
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
                                {elem.text}
                            </span>
                        </div>
                    </div>
                );
            })}
        </div>
    )
}