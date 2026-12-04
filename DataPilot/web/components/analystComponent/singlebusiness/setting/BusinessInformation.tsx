import { RiStore2Line } from "@remixicon/react"

export default function BusinessInformation() {
    return (
        <div className="card px-3 py-2 rounded-md">
            <div className="flex items-center justify-between">
                <h2 className="text-base font-semibold">Business Information</h2>
                <span className="rounded-full bg-green-500/15 px-2.5 py-0.5 text-xs font-medium text-green-500">
                    Active Access
                </span>
            </div>

            <div className="mt-4 flex items-center gap-4 px-1">
                <div className="w-15 h-15">
                <RiStore2Line className="w-full h-full" />
                </div>
                <div>
                    <p className="text-base font-semibold leading-tight">TechMart Store</p>
                    <p className="mt-1 text-xs text-gray-400">Retail & E-commerce</p>
                </div>
            </div>

            <hr className="my-4 border-white/10" />

            <div className="grid grid-cols-2 gap-x-6 gap-y-4 pb-2">
                <div>
                    <p className="text-xs text-gray-400">Assigned Role</p>
                    <p className="mt-1 text-base font-semibold">Business Analyst</p>
                </div>
                <div>
                    <p className="text-xs text-gray-400">Access Status</p>
                    <p className="mt-1 text-base font-semibold">Active</p>
                </div>
                <div>
                    <p className="text-xs text-gray-400">Joined Date</p>
                    <p className="mt-1 text-base font-semibold">Nov 01, 2026</p>
                </div>
                <div>
                    <p className="text-xs text-gray-400">Access Granted By</p>
                    <p className="mt-1 text-base font-semibold">Business Owner</p>
                </div>
            </div>
        </div>
    )
}