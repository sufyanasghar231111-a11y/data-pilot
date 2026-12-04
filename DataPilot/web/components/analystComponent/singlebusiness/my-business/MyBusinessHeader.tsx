export default function MyBusinessHeader() {
    return (
        <div className="pt-20 px-4">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-xl font-semibold text-white">
                        My Business
                    </h1>
                    <p className="text-sm text-gray-400 mt-1">
                        Business details, access, team and recent activity
                    </p>
                </div>

                <button className="flex items-center gap-2 bg-[#172554] border border-[#1E40AF]/60 text-blue-100 px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-200">
                    <span>Read Only</span>
                </button>
            </div>
        </div>
    )
}