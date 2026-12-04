export default function PermissionOverview() {
    return (
        <div className="card  px-3 py-2 rounded-md">
            <div className="flex items-center justify-between">
                <h2 className="text-base font-semibold">Your Permissions</h2>
                <span className="rounded-full bg-blue-500/15 px-2.5 py-0.5 text-xs font-medium text-blue-500">
                    Business Analyst
                </span>
            </div>

            <div className="mt-3  ">
                <div className="flex items-center justify-between py-4 first:pt-1">
                    <div>
                        <p className="text-base font-semibold leading-tight">Dashboard</p>
                        <p className="mt-1 text-xs text-gray-400">View business overview</p>
                    </div>
                    <span className="rounded-full bg-green-500/15 px-2.5 py-0.5 text-xs font-medium text-green-500">
                        View
                    </span>
                </div>

                <div className="flex items-center justify-between py-4">
                    <div>
                        <p className="text-base font-semibold leading-tight">My Business</p>
                        <p className="mt-1 text-xs text-gray-400">View business information</p>
                    </div>
                    <span className="rounded-full bg-green-500/15 px-2.5 py-0.5 text-xs font-medium text-green-500">
                        View
                    </span>
                </div>

                <div className="flex items-center justify-between py-4">
                    <div>
                        <p className="text-base font-semibold leading-tight">Datasets</p>
                        <p className="mt-1 text-xs text-gray-400">View and upload datasets</p>
                    </div>
                    <span className="rounded-full bg-green-500/15 px-2.5 py-0.5 text-xs font-medium text-green-500">
                        View / Upload
                    </span>
                </div>

                <div className="flex items-center justify-between py-4">
                    <div>
                        <p className="text-base font-semibold leading-tight">Analytics</p>
                        <p className="mt-1 text-xs text-gray-400">Access sales analytics</p>
                    </div>
                    <span className="rounded-full bg-green-500/15 px-2.5 py-0.5 text-xs font-medium text-green-500">
                        View
                    </span>
                </div>

                <div className="flex items-center justify-between py-4">
                    <div>
                        <p className="text-base font-semibold leading-tight">Reports</p>
                        <p className="mt-1 text-xs text-gray-400">Generate and download reports</p>
                    </div>
                    <span className="rounded-full bg-green-500/15 px-2.5 py-0.5 text-xs font-medium text-green-500">
                        Generate / Download
                    </span>
                </div>

                <div className="flex items-center justify-between py-4">
                    <div>
                        <p className="text-base font-semibold leading-tight">Settings</p>
                        <p className="mt-1 text-xs text-gray-400">Manage personal preferences only</p>
                    </div>
                    <span className="rounded-full bg-orange-500/15 px-2.5 py-0.5 text-xs font-medium text-orange-500">
                        Personal Only
                    </span>
                </div>
                <div className="flex items-center justify-between py-4">
                    <div>
                        <p className="text-base font-semibold leading-tight">Business Management</p>
                        <p className="mt-1 text-xs text-gray-400">Manage business profile and members</p>
                    </div>
                    <span className="rounded-full bg-red-500/15 px-2.5 py-0.5 text-xs font-medium text-red-500">
                        Restricted
                    </span>
                </div>
            </div>
           
        </div>
    )
}