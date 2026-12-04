
import { RiSearch2Line } from "@remixicon/react";

export default function FilterDataset() {
    return (
        <div className="px-4 py-3 flex flex-wrap items-center justify-between gap-4 ">

            <div className="flex items-center border border-[#26334B] bg-[#111C33] w-80 rounded-lg px-3 py-2 gap-2 focus-within:border-blue-500/50 transition-colors">
                <RiSearch2Line className="text-gray-400 text-lg shrink-0" />
                <input
                    type="text"
                    className="w-full bg-transparent text-sm text-gray-200 outline-none placeholder:text-gray-500"
                    placeholder="Search datasets..."
                />
            </div>

            <div className="flex items-center gap-1 bg-[#111C33] border border-[#26334B] rounded-lg px-2 py-1">
                <button className="px-4 py-1.5 text-sm rounded-md bg-blue-500/15 text-blue-400">All</button>
                <button className="px-4 py-1.5 text-sm rounded-md text-gray-400 hover:text-gray-200 hover:bg-[#1A2942] transition-colors">Completed</button>
                <button className="px-4 py-1.5 text-sm rounded-md text-gray-400 hover:text-gray-200 hover:bg-[#1A2942] transition-colors">Failed</button>
            </div>
            <div className="flex items-center gap-2 border border-[#26334B] bg-[#111C33] rounded-lg px-3 py-2 text-sm hover:border-[#3B4B66] transition-colors">
                <div className="flex flex-col gap-1">
                    <span className="text-[10px] text-gray-500">From</span>
                    <input
                        type="date"
                        className="w-[125px] bg-transparent text-gray-300 outline-none text-xs [color-scheme:dark] cursor-pointer"
                    />
                </div>

                <span className="text-gray-600 mt-4">—</span>

                <div className="flex flex-col gap-1">
                    <span className="text-[10px] text-gray-500">To</span>
                    <input
                        type="date"
                        className="w-[125px] bg-transparent text-gray-300 outline-none text-xs [color-scheme:dark] cursor-pointer"
                    />
                </div>
            </div>

        </div>
    );
}
