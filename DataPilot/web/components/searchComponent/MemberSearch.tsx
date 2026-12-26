import { TeamMemberType } from "@/store/slice/teamSlice";
import { RiArrowRightSLine, RiTeamLine, RiUserLine } from "@remixicon/react";

export default function MemberSearch({elem}:{elem:TeamMemberType}){
    return (
        <div className="flex items-center justify-between group py-2 px-3 rounded-xl border border-transparent bg-[#111C33] hover:bg-[#192641] hover:border-[#263B5B] transition-all duration-300 cursor-pointer">

    <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
            <RiUserLine className="text-blue-400 text-xl" />
        </div>

        <div className="flex flex-col gap-1">
            <h1 className="text-sm font-medium text-slate-200 group-hover:text-white transition-colors">
                {elem.user.username}
            </h1>
            <p className="text-xs text-slate-400">
                {elem.user.role}
            </p>
        </div>
    </div>

    <RiArrowRightSLine className="text-slate-500 text-xl group-hover:text-white group-hover:translate-x-1 transition-all duration-300" />

</div>
    )
}