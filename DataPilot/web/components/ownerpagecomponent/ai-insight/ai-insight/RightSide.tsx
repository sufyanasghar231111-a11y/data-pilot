import { RiFullscreenLine, RiSendInsLine, RiSparkling2Fill } from "@remixicon/react";
import AiChat from "./AiChat";

export default function RightSide() {
    return (
        <div className="w-[32%] h-full min-h-0 card rounded-md overflow-hidden ">
            <div className="flex flex-col w-full h-full min-h-0">
            <div className="flex items-center justify-between border-b pb-3 border-gray-700 h-15 px-4 py-3 shrink-0">
                <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1">
                        <RiSparkling2Fill className="text-blue-500" size={22} />
                        <h1 className="text-sm font-semibold">Ask DataPilot</h1>
                    </div>
                    <button className="px-3 py-1 rounded-full bg-blue-600/10 text-blue-500 text-[11px]">Ai Assistant</button>
                </div>
                <RiFullscreenLine className="text-gray-400 hover:text-gray-300" size={20} />
            </div>
            <div className="flex-1 min-h-0 overflow-y-auto px-4 py-3 custom-scrollbar">
                <AiChat />
            </div>
            <div className="h-20 flex items-center justify-center w-full px-4 bg-[#111C33] shrink-0">
                <div className="flex items-center gap-3 border border-[#26334B] bg-[#111C34] rounded-md py-2 px-3 w-full max-w-3xl focus-within:border-blue-500/60 transition-colors">
                    <input
                        type="text"
                        className="w-full bg-transparent outline-none text-sm text-white placeholder:text-gray-500"
                        placeholder="Ask anything about your business..."
                    />

                    <button className="shrink-0 p-2 rounded-lg bg-blue-600 hover:bg-blue-600 text-white transition-colors">
                        <RiSendInsLine size={18} />
                    </button>
                </div>
            </div>
            </div>
        </div>
    )
}