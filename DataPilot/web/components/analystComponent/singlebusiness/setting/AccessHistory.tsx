export default function AccessHistory() {
    return (
        <div className="card px-3 py-2 rounded-md">
            <ol>
                <li className="flex gap-4">
                    <div className="flex w-4 flex-col items-center">
                        <span className="text-base leading-6">1</span>
                        <span className="my-1 w-px flex-1 bg-white/20" />
                    </div>
                    <div className="pb-3">
                        <p className="text-base font-semibold leading-6">Invitation Sent</p>
                        <p className="text-xs text-gray-400">Invitation created by business owner</p>
                    </div>
                </li>

                <li className="flex gap-4">
                    <div className="flex w-4 flex-col items-center">
                        <span className="text-base leading-6">2</span>
                        <span className="my-1 w-px flex-1 bg-white/20" />
                    </div>
                    <div className="pb-3">
                        <p className="text-base font-semibold leading-6">Invitation Accepted</p>
                        <p className="text-xs text-gray-400">Analyst accepted the business invitation</p>
                    </div>
                </li>

                <li className="flex gap-4">
                    <div className="flex w-4 flex-col items-center">
                        <span className="text-base leading-6">3</span>
                    </div>
                    <div>
                        <p className="text-base font-semibold leading-6">Access Activated</p>
                        <p className="text-xs text-green-500">Current access is active</p>
                    </div>
                </li>
            </ol>
        </div>
    )
}