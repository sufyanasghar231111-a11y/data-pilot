import { OnlyDataSet, statusConfig } from "@/types/dataSetType";
import { Names } from "@/utils/Names";
import { RiFileExcel2Line, RiMore2Fill } from "@remixicon/react";

export default function DataSetSearchResult({ elem, selected }: { elem: OnlyDataSet, selected: string }) {

    const status = statusConfig[elem.status]
    const Icon = status.icon

    return (
   <div
    className={`group flex items-center justify-between gap-4 p-4 rounded-xl
    ${elem.id === selected
        ? 'bg-[#192641] border-[#52698D]'
        : 'bg-[#111C33] border-[#26334B]/70 hover:bg-[#172440] hover:border-[#344766]'
    }
    border transition-all duration-300`}
>
            <div className="flex items-center gap-3 min-w-0">

                <div className="w-12 h-12 shrink-0 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                    <RiFileExcel2Line className="text-emerald-400 text-2xl" />
                </div>

                <div className="flex flex-col gap-1 min-w-0">
                    <h1 className="text-sm font-semibold text-slate-200 group-hover:text-white transition-colors truncate">
                        {elem.fileName}
                    </h1>

                    <div className="flex items-center gap-2 text-[11px] text-slate-500">
                        {/* <span className="w-1 h-1 rounded-full bg-slate-600" /> */}
                        <span>{(elem.fileSize || 0) > 1024 * 1024 ? `${((elem.fileSize || 0)/ 1024 * 1024).toFixed(2)} MB`:`${((elem.fileSize || 0)/ 1024).toFixed(2)} KB`}</span>
                    </div>
                </div>
            </div>

            <div className="flex items-center gap-5 shrink-0">

                <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-full bg-blue-500/15 border border-blue-500/20 flex items-center justify-center text-xs font-semibold text-blue-400">
                        <Names username={elem.user.username} />
                    </div>

                    <div className="flex flex-col gap-1">
                        <p className="text-xs font-medium text-slate-300">
                            {elem.user.username}
                        </p>
                        <p className="text-[10px] text-slate-500">
                            {elem.user.role}
                        </p>
                    </div>
                </div>

                <div className={`flex items-center gap-2 px-3 py-2 rounded-lg ${status.badge} border`}>
                    <Icon size={20} />
                    <span className={`text-[11px] font-medium ${status.iconColor}`}>
                        {status.label}
                    </span>
                </div>

                <button className="w-9 h-9 flex items-center justify-center rounded-full bg-[#192641] border border-[#263B5B] text-slate-400 hover:text-white hover:bg-[#263B5B] transition-all duration-200">
                    <RiMore2Fill size={19} />
                </button>

            </div>
        </div>
    )
}