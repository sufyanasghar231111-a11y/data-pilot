import { RiArrowUpLine, RiBuilding2Fill, RiTrophyFill } from "@remixicon/react";

export default function TopGrowth() {
    return (
        <div className="w-[40%] card p-3">

            <div className="flex items-center gap-3 pb-3 border-b border-[#26334B]">
                <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-purple-500/15 text-purple-400">
                    <RiTrophyFill size={19} />
                </div>
                <div>
                    <h1 className="text-sm font-semibold text-white">
                        Top Growth
                    </h1>
                    <p className="text-xs text-gray-500">
                        Best performing businesses
                    </p>
                </div>
            </div>

            <div className="flex items-center justify-between gap-3 py-3">

                <div className="flex items-center gap-3 min-w-0">

                    <span className="text-sm font-bold text-purple-400 w-5">
                        01
                    </span>

                    <div className="flex items-center justify-center w-10 h-10 shrink-0 rounded-lg bg-blue-500/15 text-blue-400">
                        <RiBuilding2Fill size={19} />
                    </div>

                    <div className="min-w-0">
                        <h1 className="text-sm font-medium text-gray-200 truncate">
                            TechNova Solutions
                        </h1>
                        <p className="text-xs text-gray-500 mt-1">
                            $1,000 revenue
                        </p>
                    </div>
                </div>

                <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-emerald-500/10 text-emerald-400 shrink-0">
                    <RiArrowUpLine size={15} />
                    <span className="text-xs font-semibold">
                        +24%
                    </span>
                </div>

            </div>
            <div className="flex items-center justify-between gap-3 py-3">

                <div className="flex items-center gap-3 min-w-0">

                    <span className="text-sm font-bold text-purple-400 w-5">
                        01
                    </span>

                    <div className="flex items-center justify-center w-10 h-10 shrink-0 rounded-lg bg-blue-500/15 text-blue-400">
                        <RiBuilding2Fill size={19} />
                    </div>

                    <div className="min-w-0">
                        <h1 className="text-sm font-medium text-gray-200 truncate">
                            TechNova Solutions
                        </h1>
                        <p className="text-xs text-gray-500 mt-1">
                            $1,000 revenue
                        </p>
                    </div>
                </div>

                <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-emerald-500/10 text-emerald-400 shrink-0">
                    <RiArrowUpLine size={15} />
                    <span className="text-xs font-semibold">
                        +24%
                    </span>
                </div>

            </div>
            <div className="flex items-center justify-between gap-3 py-3">

                <div className="flex items-center gap-3 min-w-0">

                    <span className="text-sm font-bold text-purple-400 w-5">
                        01
                    </span>

                    <div className="flex items-center justify-center w-10 h-10 shrink-0 rounded-lg bg-blue-500/15 text-blue-400">
                        <RiBuilding2Fill size={19} />
                    </div>

                    <div className="min-w-0">
                        <h1 className="text-sm font-medium text-gray-200 truncate">
                            TechNova Solutions
                        </h1>
                        <p className="text-xs text-gray-500 mt-1">
                            $1,000 revenue
                        </p>
                    </div>
                </div>

                <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-emerald-500/10 text-emerald-400 shrink-0">
                    <RiArrowUpLine size={15} />
                    <span className="text-xs font-semibold">
                        +24%
                    </span>
                </div>

            </div>
        </div>
    )
}