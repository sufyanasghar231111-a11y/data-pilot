import { RiSearchLine } from "@remixicon/react";

export default function NotFound() {
    return (
        <div className="flex flex-col items-center justify-center py-12 px-4 text-center ">

            <div className="w-14 h-14 rounded-full bg-slate-700/20 border border-slate-600/20 flex items-center justify-center mb-4">
                <RiSearchLine className="text-2xl text-slate-400" />
            </div>

            <h2 className="text-sm font-semibold text-slate-200 mb-1">
                No results found
            </h2>

            <p className="text-xs text-slate-400 max-w-xs leading-relaxed">
                We couldn&apos;t find anything matching your search. Try different keywords or check your spelling.
            </p>

        </div>
    )
}