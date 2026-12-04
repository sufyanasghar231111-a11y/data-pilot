export default function SettingHeader() {
    return (
        <div className="pt-20 px-4 fixed w-[80%] bg-[#0B1224]">
            <div className=" flex items-center justify-between border-b border-gray-700 pb-4">
                <div>
                    <h1 className="text-xl font-semibold">Business Settings</h1>
                    <h1 className="text-sm text-gray-400">Manage your business preferences and configuration.</h1>
                </div>
                <button className="px-3 py-1 rounded-full bg-green-500/10 text-green-500 text-xs">Active Business</button>
            </div>
        </div>
    )
}