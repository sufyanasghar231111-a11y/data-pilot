import {
  RiAiGenerate2Fill,
  RiArrowRightLongLine,
  RiStockLine,
  RiAlertFill,
  RiTrophyFill,
} from "@remixicon/react";

export default function AiSuggestion() {
  return (
    <div className="px-3.5 py-2 rounded-md card w-full mt-1">
      <div className="flex items-center justify-between border-b pb-2 border-gray-700">
        <div className="flex items-center gap-2">
          <RiAiGenerate2Fill size={20} className="text-blue-500" />
          <div className="text-sm font-semibold">AI Insights</div>
        </div>
        <div className="flex items-center gap-2 text-xs text-blue-400 group cursor-pointer">
          View Details
          <RiArrowRightLongLine size={18} className="group-hover:translate-x-1 transition-all duration-300" />
        </div>
      </div>

      <div className="flex items-center gap-3 border-b border-gray-700 py-2">
        <div className="rounded-full w-10 h-10 bg-blue-600/15 text-blue-500 flex items-center justify-center">
          <RiStockLine size={20} />
        </div>
        <p className="text-sm">
          Revenue increased by 18.5% compared to the previous month, driven by Electronics category, which grew by 32%.
        </p>
      </div>

      <div className="flex items-center gap-3 border-b border-gray-700 py-2">
        <div className="rounded-full w-10 h-10 bg-amber-500/15 text-amber-500 flex items-center justify-center">
          <RiAlertFill size={20} />
        </div>
        <p className="text-sm">
          Clothing sales dropped by 22%. Consider reviewing pricing or marketing strategies.
        </p>
      </div>

      <div className="flex items-center gap-3 py-2">
        <div className="rounded-full w-10 h-10 bg-purple-600/15 text-purple-400 flex items-center justify-center">
          <RiTrophyFill size={20} />
        </div>
        <p className="text-sm">
          Wireless Headphones is your best-performing product, contributing 34.2% of total sales.
        </p>
      </div>
    </div>
  );
}