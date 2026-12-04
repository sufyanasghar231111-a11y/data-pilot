import {
    RiArrowRightLongLine,
    RiMoreLine,
    RiTeamFill
} from "@remixicon/react";

export default function TeamMember() {
    return (
        <div className="card w-[60%] overflow-hidden rounded-lg">
            <div className="flex items-center justify-between border-b border-[#26334B] px-4 py-3">
                <div className="flex items-center gap-2.5">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500/10">
                        <RiTeamFill size={18} className="text-blue-400" />
                    </div>

                    <div>
                        <h1 className="text-sm font-semibold text-gray-200">
                            Team Members
                        </h1>
                        <h1 className="mt-0.5 text-[11px] font-normal text-gray-400">
                            People who have access to this business
                        </h1>
                    </div>
                </div>

                <button className="group flex items-center gap-1 text-xs font-medium text-blue-400 transition-colors hover:text-blue-300">
                    View All
                    <RiArrowRightLongLine
                        size={16}
                        className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                </button>
            </div>

            <div className="grid grid-cols-[1.5fr_2fr_1.2fr_1.5fr_1fr] items-center gap-2 border-b border-[#26334B] bg-[#151F35] px-4 py-3">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                    Name
                </div>
                <div className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                    Email
                </div>
                <div className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                    Role
                </div>
                <div className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                    Joined
                </div>
                <div className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                    Status
                </div>
            </div>

            <div className="grid grid-cols-[1.5fr_2fr_1.2fr_1.5fr_1fr] items-center gap-2 px-4 py-2 transition-colors hover:bg-[#151F35]/50 border-t border-[#26334B] ">
                <div className="flex min-w-0 items-center gap-2">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-blue-500/20 bg-blue-500/10 text-xs font-semibold text-blue-400">
                        S
                    </div>
                    <div className="truncate text-xs font-medium text-gray-200">
                        Sufyan Asghar
                    </div>
                </div>

                <div className="truncate text-xs text-gray-400">
                    sufyanasghar231111@gmail.com
                </div>

                <div>
                    <span className="inline-flex rounded-full border border-blue-500/20 bg-blue-500/10 px-2.5 py-1 text-[10px] font-medium text-blue-400">
                        Owner
                    </span>
                </div>

                <div className="text-xs text-gray-400">
                    Oct 1, 2026
                </div>

                <div className="flex items-center justify-between gap-1">
                    <span className="inline-flex rounded-full border border-green-500/20 bg-green-500/10 px-2.5 py-1 text-[10px] font-medium text-green-400">
                        Active
                    </span>

                    <button className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-gray-400 transition-colors hover:bg-[#26334B] hover:text-gray-200">
                        <RiMoreLine size={18} />
                    </button>
                </div>
            </div>
            <div className="grid grid-cols-[1.5fr_2fr_1.2fr_1.5fr_1fr] items-center gap-2 px-4 py-2 transition-colors hover:bg-[#151F35]/50 border-t border-[#26334B] ">
                <div className="flex min-w-0 items-center gap-2">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-blue-500/20 bg-blue-500/10 text-xs font-semibold text-blue-400">
                        S
                    </div>
                    <div className="truncate text-xs font-medium text-gray-200">
                        Sufyan Asghar
                    </div>
                </div>

                <div className="truncate text-xs text-gray-400">
                    sufyanasghar231111@gmail.com
                </div>

                <div>
                    <span className="inline-flex rounded-full border border-blue-500/20 bg-blue-500/10 px-2.5 py-1 text-[10px] font-medium text-blue-400">
                        Owner
                    </span>
                </div>

                <div className="text-xs text-gray-400">
                    Oct 1, 2026
                </div>

                <div className="flex items-center justify-between gap-1">
                    <span className="inline-flex rounded-full border border-green-500/20 bg-green-500/10 px-2.5 py-1 text-[10px] font-medium text-green-400">
                        Active
                    </span>

                    <button className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-gray-400 transition-colors hover:bg-[#26334B] hover:text-gray-200">
                        <RiMoreLine size={18} />
                    </button>
                </div>
            </div>
            <div className="grid grid-cols-[1.5fr_2fr_1.2fr_1.5fr_1fr] items-center gap-2 px-4 py-2 transition-colors hover:bg-[#151F35]/50 border-t border-[#26334B] ">
                <div className="flex min-w-0 items-center gap-2">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-blue-500/20 bg-blue-500/10 text-xs font-semibold text-blue-400">
                        S
                    </div>
                    <div className="truncate text-xs font-medium text-gray-200">
                        Sufyan Asghar
                    </div>
                </div>

                <div className="truncate text-xs text-gray-400">
                    sufyanasghar231111@gmail.com
                </div>

                <div>
                    <span className="inline-flex rounded-full border border-blue-500/20 bg-blue-500/10 px-2.5 py-1 text-[10px] font-medium text-blue-400">
                        Owner
                    </span>
                </div>

                <div className="text-xs text-gray-400">
                    Oct 1, 2026
                </div>

                <div className="flex items-center justify-between gap-1">
                    <span className="inline-flex rounded-full border border-green-500/20 bg-green-500/10 px-2.5 py-1 text-[10px] font-medium text-green-400">
                        Active
                    </span>

                    <button className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-gray-400 transition-colors hover:bg-[#26334B] hover:text-gray-200">
                        <RiMoreLine size={18} />
                    </button>
                </div>
            </div>
            <div className="grid grid-cols-[1.5fr_2fr_1.2fr_1.5fr_1fr] items-center gap-2 px-4 py-2 transition-colors hover:bg-[#151F35]/50 border-t border-[#26334B] ">
                <div className="flex min-w-0 items-center gap-2">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-blue-500/20 bg-blue-500/10 text-xs font-semibold text-blue-400">
                        S
                    </div>
                    <div className="truncate text-xs font-medium text-gray-200">
                        Sufyan Asghar
                    </div>
                </div>

                <div className="truncate text-xs text-gray-400">
                    sufyanasghar231111@gmail.com
                </div>

                <div>
                    <span className="inline-flex rounded-full border border-blue-500/20 bg-blue-500/10 px-2.5 py-1 text-[10px] font-medium text-blue-400">
                        Owner
                    </span>
                </div>

                <div className="text-xs text-gray-400">
                    Oct 1, 2026
                </div>

                <div className="flex items-center justify-between gap-1">
                    <span className="inline-flex rounded-full border border-green-500/20 bg-green-500/10 px-2.5 py-1 text-[10px] font-medium text-green-400">
                        Active
                    </span>

                    <button className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-gray-400 transition-colors hover:bg-[#26334B] hover:text-gray-200">
                        <RiMoreLine size={18} />
                    </button>
                </div>
            </div>
        </div>
    );
}