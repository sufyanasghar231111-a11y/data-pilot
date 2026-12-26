import { TeamMemberType } from "@/store/slice/teamSlice";
import { Names } from "@/utils/Names";
import { RiMore2Fill } from "@remixicon/react";

export default function MemberSearchResult({ elem, selected }: { elem: TeamMemberType, selected: string }) {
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

                <div className="w-11 h-11 shrink-0 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-sm font-semibold text-blue-400">
                    <Names username={elem.user.username} />
                </div>

                <div className="flex flex-col gap-1 min-w-0">
                    <h1 className="text-sm font-semibold text-slate-200 group-hover:text-white transition-colors">
                        {elem.user.username}
                    </h1>
                    <p className="text-xs text-slate-400 truncate">
                        {elem.user.email}
                    </p>
                </div>
            </div>

            <div className="flex items-center gap-4 shrink-0">

                <div className="px-3 py-1.5 rounded-lg bg-blue-500/10 border border-blue-500/20">
                    <span className="text-[11px] font-medium text-blue-400">
                        {elem.user.role}
                    </span>
                </div>

                <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-500/[0.07] border border-emerald-500/15">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    <span className="text-[11px] font-medium text-emerald-400">
                        Active
                    </span>
                </div>

                <button className="w-9 h-9 flex items-center justify-center rounded-full bg-[#192641] border border-[#263B5B] text-slate-400 hover:text-white hover:bg-[#263B5B] transition-all duration-200">
                    <RiMore2Fill size={19} />
                </button>


            </div>
        </div>
    )
}