import { AllBusiness } from "@/contexts/BusinessContext";
import { industryConfig } from "../ownerpagecomponent/AllBusinesscomponent/AllBusinessDetail";
import { RiArrowRightSFill, RiArrowRightSLine } from "@remixicon/react";

export default function BusinessSearch({ elem }: { elem: AllBusiness }) {
    const status = industryConfig[elem.industry]
    const Icon = status.icon
    return (
        <div className="flex items-center justify-between group  rounded-lg py-2 px-3 border border-transparent bg-[#111C33] hover:bg-[#192641] hover:border-[#263B5B] transition-all duration-300 cursor-pointer">

            <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-lg border flex items-center justify-center ${status.style}`}>
                    <Icon />
                </div>

                <div className="flex flex-col gap-1">
                    <h1 className="text-sm font-medium text-slate-200 group-hover:text-white transition-colors">
                        {elem.name}
                    </h1>
                    <p className="text-xs text-slate-400 group-hover:text-slate-300 transition-colors truncate w-60">
                        {elem.description}
                    </p>
                </div>
            </div>

            <div>
                <RiArrowRightSLine className="text-slate-500 text-xl group-hover:text-white group-hover:translate-x-1 transition-all duration-300" />
            </div>

        </div>
    )
}