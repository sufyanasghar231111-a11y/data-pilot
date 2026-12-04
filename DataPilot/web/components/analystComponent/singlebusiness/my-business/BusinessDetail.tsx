export default function BusinessDetail() {
    return (
        <div className="px-4 py-3">
            <div className="px-4 py-3 rounded-md card">
                <div className="flex items-center justify-between">
                    <div className="font-semibold text-sm">1. Business Information</div>
                    <button className="text-xs text-green-500 bg-green-500/10 rounded-full px-3 py-1">Active</button>
                </div>
                <div className="text-lg font-semibold py-3">TechMart Store</div>
                <div className="text-xs text-gray-400 border-b border-gray-700 pb-5">Retail & E-commerce</div>
                <div className="flex pt-4">
                    <div className="w-[50%] flex flex-col gap-3">
                        <div>
                            <h1 className="text-xs text-gray-400">Business Description</h1>
                            <h1 className="text-lg font-semibold">Online retail store</h1>
                        </div>
                        <div>
                            <h1 className="text-xs text-gray-400">Contact Number</h1>
                            <h1 className="text-lg font-semibold">+92 300 1234567</h1>
                        </div>
                        <div>
                            <h1 className="text-xs text-gray-400">Location</h1>
                            <h1 className="text-lg font-semibold">Gujranwala, Pakistan</h1>
                        </div>
                    </div>
                    <div className="w-[50%] flex flex-col gap-3">
                        <div>
                            <h1 className="text-xs text-gray-400">Business Email</h1>
                            <h1 className="text-lg font-semibold">hello@techmart.com</h1>
                        </div>
                        <div>
                            <h1 className="text-xs text-gray-400">Website</h1>
                            <h1 className="text-lg font-semibold">techmart.com</h1>
                        </div>
                        <div>
                            <h1 className="text-xs text-gray-400">Currency</h1>
                            <h1 className="text-lg font-semibold">PKR (₨)</h1>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}