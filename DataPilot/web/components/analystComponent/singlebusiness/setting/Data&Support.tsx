import {
    RiShieldCheckFill,
    RiDownloadLine,
    RiDeleteBinFill,
    RiCustomerService2Fill,
    RiArrowRightUpLine,
    RiMailFill,
} from "@remixicon/react";

export default function DataAndSupport() {
    return (
        <div className="flex gap-2 pt-2">
            <div className="w-[50%] card px-5 py-4 rounded-md">
                <div className="flex items-center gap-3">
                    <RiShieldCheckFill size={34} className="text-emerald-500" />
                    <div>
                        <h3 className="text-sm font-semibold text-white">Data & Privacy</h3>
                        <p className="text-xs text-slate-400">Your data security and privacy options</p>
                    </div>
                </div>

                <div className="mt-5 flex gap-4">
                    <div className="my-1 w-px bg-slate-600/60" />
                    <div className="flex flex-1 flex-col gap-4">
                        <div className="flex items-center justify-between gap-4 min-h-[58px]">
                            <div>
                                <p className="text-sm font-medium text-white">Download My Data</p>
                                <p className="text-xs text-slate-400 mt-1">
                                    Get a copy of your account data and activity
                                </p>
                            </div>
                            <button className="shrink-0 flex items-center gap-2 rounded-md border border-slate-600/60 bg-slate-800/40 px-5 py-2.5 text-xs font-medium text-white transition hover:bg-slate-700/50">
                                <RiDownloadLine size={15} />
                                Download
                            </button>
                        </div>

                        <div className="flex items-center justify-between gap-4 min-h-[58px]">
                            <div>
                                <p className="text-sm font-medium text-white">Delete Account</p>
                                <p className="text-xs text-slate-400 mt-1">
                                    This action is irreversible. Please be careful.
                                </p>
                            </div>
                            <button className="shrink-0 flex items-center gap-2 rounded-md border border-red-500/60 bg-red-500/10 px-5 py-2.5 text-xs font-medium text-red-400 transition hover:bg-red-500/20">
                                <RiDeleteBinFill size={15} />
                                Delete Account
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="w-[50%] card px-5 py-4 rounded-md">
                <div className="flex items-center gap-3">
                    <RiCustomerService2Fill size={34} className="text-violet-500" />
                    <div>
                        <h3 className="text-sm font-semibold text-white">Help & Support</h3>
                        <p className="text-xs text-slate-400">Get help whenever you need it</p>
                    </div>
                </div>

                <div className="mt-5 flex gap-4">
                    <div className="my-1 w-px bg-slate-600/60" />
                    <div className="flex flex-1 flex-col gap-5">
                        <div className="flex items-center justify-between gap-4 min-h-[58px]">
                            <div>
                                <p className="text-sm font-medium text-white">Documentation</p>
                                <p className="text-xs text-slate-400 mt-1">
                                    Learn how to use DataPilot
                                </p>
                            </div>
                            <button className="shrink-0 flex items-center gap-2 rounded-md border border-slate-600/60 bg-slate-800/40 px-5 py-2.5 text-xs font-medium text-white transition hover:bg-slate-700/50">
                                View Docs
                                <RiArrowRightUpLine size={15} />
                            </button>
                        </div>

                        <div className="flex items-center justify-between gap-4 min-h-[58px]">
                            <div>
                                <p className="text-sm font-medium text-white">Contact Support</p>
                                <p className="text-xs text-slate-400 mt-1">
                                    Our team is here to help
                                </p>
                            </div>
                            <button className="shrink-0 flex items-center gap-2 rounded-md border border-slate-600/60 bg-slate-800/40 px-5 py-2.5 text-xs font-medium text-white transition hover:bg-slate-700/50">
                                <RiMailFill size={15} />
                                Contact Us
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}