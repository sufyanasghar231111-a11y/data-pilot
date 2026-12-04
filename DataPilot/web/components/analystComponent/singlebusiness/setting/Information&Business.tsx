import {
    RiUserLine,
    RiPencilLine,
    RiCameraLine,
    RiCalendarCheckLine,
    RiFileTextLine,
    RiBriefcaseLine,
    RiCheckboxCircleFill,
    RiStore2Line,
    RiUserSettingsLine,
    RiCalendarScheduleLine,
} from "@remixicon/react";

export default function InformationAndBusiness() {
    return (
        <div className="flex gap-2">
            <div className="w-[50%] card px-5 py-5 rounded-md">
                <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-500/20 text-blue-400">
                            <RiUserLine size={20} />
                        </div>
                        <div>
                            <h3 className="text-sm font-semibold text-white">Profile Information</h3>
                            <p className="text-xs text-slate-400">Your personal information</p>
                        </div>
                    </div>
                    <button className="flex items-center gap-2 rounded-md border border-slate-600/60 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-slate-700/40">
                        <RiPencilLine size={14} />
                        Edit Profile
                    </button>
                </div>

                <div className="mt-8 flex items-center">
                    <div className="flex flex-1 items-center gap-6 pr-4">
                        <div className="relative">
                            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-blue-700/60 text-xl font-semibold text-white">
                                JD
                            </div>
                            <span className="absolute bottom-0.5 right-0.5 flex h-7 w-7 items-center justify-center rounded-full bg-slate-800 text-slate-300">
                                <RiCameraLine size={17} />
                            </span>
                        </div>
                        <div>
                            <p className="text-base font-semibold text-white">John Doe</p>
                            <p className="text-xs text-slate-400">john.doe@data-pilot.com</p>
                            <span className="mt-1.5 inline-block rounded-md bg-blue-600/30 px-2 py-0.5 text-[11px] font-medium text-white">
                                Business Analyst
                            </span>
                        </div>
                    </div>

                    <div className="h-16 w-px bg-slate-700/60" />

                    <div className="flex flex-1 flex-col gap-3 pl-4">
                        <div className="flex items-start gap-2">
                            <RiCalendarCheckLine size={16} className="mt-0.5 text-slate-400" />
                            <div>
                                <p className="text-xs text-slate-400">Joined on</p>
                                <p className="text-sm font-semibold text-white">Nov 1, 2026</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-2">
                            <RiFileTextLine size={16} className="mt-0.5 text-slate-400" />
                            <div>
                                <p className="text-xs text-slate-400">Assigned Business</p>
                                <p className="text-sm font-semibold text-white">TechMart Store</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="w-[50%] card px-5 py-5 rounded-md">
                <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-500/20 text-indigo-400">
                            <RiBriefcaseLine size={20} />
                        </div>
                        <div>
                            <h3 className="text-sm font-semibold text-white">Business Access</h3>
                            <p className="text-xs text-slate-400">Your access details for this business</p>
                        </div>
                    </div>
                    <span className="flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-medium text-emerald-400">
                        <RiCheckboxCircleFill size={14} />
                        Active Access
                    </span>
                </div>

                <div className="mt-6 flex items-center">
                    <div className="flex flex-1 items-center gap-4 pr-4">
                        <div className="flex h-20 w-20 items-center justify-center rounded-lg bg-slate-800/80 text-indigo-400">
                            <RiStore2Line size={30} />
                        </div>
                        <div>
                            <p className="text-base font-semibold text-white">TechMart Store</p>
                            <p className="text-xs text-slate-400">Retail & E-commerce</p>
                        </div>
                    </div>

                    <div className="h-16 w-px bg-slate-700/60" />

                    <div className="flex flex-1 flex-col gap-3 pl-4">
                        <div className="flex items-start gap-2">
                            <RiUserSettingsLine size={16} className="mt-0.5 text-slate-400" />
                            <div>
                                <p className="text-xs text-slate-400">Your Role</p>
                                <p className="text-sm font-semibold text-white">Business Analyst</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-2">
                            <RiCalendarScheduleLine size={16} className="mt-0.5 text-slate-400" />
                            <div>
                                <p className="text-xs text-slate-400">Access Since</p>
                                <p className="text-sm font-semibold text-white">Nov 1, 2026</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}