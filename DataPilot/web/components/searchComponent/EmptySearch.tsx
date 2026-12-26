import { RiSearch2Line } from "@remixicon/react";

export default function EmptySearch() {
    return (
        <div className="flex flex-col items-center justify-center py-12 px-4 text-center rounded-xl">

            <div className="w-14 h-14 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-4">
                <RiSearch2Line className="text-2xl text-blue-400" />
            </div>

            <h2 className="text-sm font-semibold text-slate-200 mb-1">
                Search your workspace
            </h2>

            <p className="text-xs text-slate-400 max-w-xs leading-relaxed">
                Find businesses, datasets, reports, and team members by entering a keyword.
            </p>

        </div>
    )
}