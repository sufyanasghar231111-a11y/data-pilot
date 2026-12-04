
import {
    RiDatabase2Fill,
    RiFileList3Fill,
    RiHomeSmile2Fill,
    RiInformationFill,
} from "@remixicon/react";

export default function DashBoardHeader() {
    return (
        <div className="pt-20 px-4 pb-5">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">

                <div className="flex items-center gap-4 min-w-0">
                    <div className="w-16 h-16 sm:w-25 sm:h-25 shrink-0 rounded-2xl flex items-center justify-center bg-indigo-500/10 border border-indigo-500/15 text-indigo-400">
                        <RiHomeSmile2Fill size={32} />
                    </div>

                    <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-3 mb-1">
                            <h1 className="text-xl font-semibold text-white tracking-tight">
                                TechMart Store
                            </h1>

                            <span className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-green-500/10 text-green-400 border border-green-500/15">
                                <span className="inline-block w-1.5 h-1.5 rounded-full bg-green-400 mr-1.5" />
                                Active
                            </span>
                        </div>

                        <p className="text-sm text-gray-400">
                            Retail & E-commerce
                        </p>

                        <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-gray-400">
                            <div className="flex items-center gap-2">
                                <RiDatabase2Fill size={15} className="" />
                                <span>12 Datasets</span>
                            </div>

                            <div className="flex items-center gap-2">
                                <RiFileList3Fill size={15} className="" />
                                <span>18 Reports</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex items-start gap-3 max-w-full lg:max-w-[320px] rounded-xl border border-blue-500/15 bg-blue-500/5 px-4 py-3.5">
                    <RiInformationFill
                        size={19}
                        className="text-blue-400 shrink-0 mt-0.5"
                    />

                    <div>
                        <p className="text-xs leading-relaxed text-gray-400 mt-1">
                            You have read-only access to this business data.
                        </p>
                    </div>
                </div>

            </div>
        </div>
    );
}
