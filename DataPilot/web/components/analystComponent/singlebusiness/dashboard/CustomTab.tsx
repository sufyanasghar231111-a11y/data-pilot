
const tabs = [
    "Overview",
    "Sales Analysis",
    "Product Performance",
    "Category Analysis",
    "Forecast",
];

export default function CustomTab() {
    return (
        <div className="px-4 mx-4 border-b border-gray-700/70">
            <div className="flex items-center gap-7 overflow-x-auto scrollbar-hide">
                {tabs.map((tab, index) => (
                    <button
                        key={tab}
                        className={`relative shrink-0 py-3 text-sm font-medium transition-colors duration-200
                            ${index === 0
                                ? "text-blue-400"
                                : "text-gray-400 hover:text-gray-200"
                            }`}
                    >
                        {tab}

                        {index === 0 && (
                            <span className="absolute bottom-0 left-0 w-full h-[2px] rounded-full bg-blue-500" />
                        )}
                    </button>
                ))}
            </div>
        </div>
    );
}
