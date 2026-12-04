import { RiUserLine, RiCheckLine } from "@remixicon/react";

const permissions = ["Dataset Access", "Report Access", "Analytics Access"];

export default function BusinessAccess() {
    return (
        <div className="w-[50%] card px-3 py-4 rounded-md">
            <h3 className="text-base font-semibold text-white mb-4">2. My Access</h3>

            <div className="flex items-center gap-3 mb-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-indigo-500/20">
                    <RiUserLine className="h-5 w-5 text-indigo-300" />
                </div>
                <div className="flex flex-col items-start gap-1">
                    <span className="text-base font-semibold text-white">Business Analyst</span>
                    <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-medium text-emerald-400">
                        Active Access
                    </span>
                </div>
            </div>

            <hr className="border-white/10 mb-4" />

            <div className="mb-4">
                <p className="text-xs text-gray-400 mb-1">Joined Date</p>
                <p className="text-lg font-semibold text-white">12 September 2026</p>
            </div>

            <div>
                <p className="text-xs text-gray-400 mb-2">Access Permissions</p>
                <ul className="flex flex-col gap-3">
                    {permissions.map((permission) => (
                        <li
                            key={permission}
                            className="flex items-center justify-between text-sm text-gray-200"
                        >
                            <span>{permission}</span>
                            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-400">
                                <RiCheckLine className="h-3.5 w-3.5 text-slate-900" />
                            </span>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}