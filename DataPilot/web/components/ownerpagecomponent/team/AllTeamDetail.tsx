import { RiSearch2Line } from "@remixicon/react";

export default function AllTeamDetail() {
  return (
    <div className="bg-[#0B1224] px-4 py-2">
      <div className="card rounded-md border border-white/15 bg-black px-4 pt-4 pb-2 text-white">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-base font-semibold">Team Members</h2>
          <span className="text-xs text-gray-300">12 members</span>
        </div>

        <div className="flex items-center gap-2 pb-4">
          <div className="flex h-10 flex-1 items-center gap-2 rounded-lg border border-white/15 bg-[#111A33] px-3 text-sm text-gray-200">
            <span><RiSearch2Line size={20} /></span>
            <input type="text" className="outline-0 w-full " placeholder="Search members..." />
          </div>
          <div className="flex h-10 items-center rounded-lg border border-white/15 px-3 text-sm text-gray-200">
            All Roles
          </div>
          <div className="flex h-10 items-center rounded-lg border border-white/15 px-3 text-sm text-gray-200">
            All Status
          </div>
        </div>

        <div className="flex items-center gap-3 border-t border-white/10 py-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-700/60 text-xs font-semibold">
            AA
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-base font-semibold leading-tight">Ali Ahmed</p>
            <p className="truncate text-xs text-gray-200">ali@example.com</p>
          </div>
          <span className="w-16 text-sm text-gray-200">Owner</span>
          <span className="rounded-full bg-green-950 px-3 py-0.5 text-xs font-semibold text-green-500">
            Active
          </span>
          <span className="px-1 text-gray-200">⋮</span>
        </div>
        <div className="flex items-center gap-3 border-t border-white/10 py-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-700/60 text-xs font-semibold">
            AA
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-base font-semibold leading-tight">Ali Ahmed</p>
            <p className="truncate text-xs text-gray-200">ali@example.com</p>
          </div>
          <span className="w-16 text-sm text-gray-200">Owner</span>
          <span className="rounded-full bg-green-950 px-3 py-0.5 text-xs font-semibold text-green-500">
            Active
          </span>
          <span className="px-1 text-gray-200">⋮</span>
        </div>
        <div className="flex items-center gap-3 border-t border-white/10 py-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-700/60 text-xs font-semibold">
            AA
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-base font-semibold leading-tight">Ali Ahmed</p>
            <p className="truncate text-xs text-gray-200">ali@example.com</p>
          </div>
          <span className="w-16 text-sm text-gray-200">Owner</span>
          <span className="rounded-full bg-green-950 px-3 py-0.5 text-xs font-semibold text-green-500">
            Active
          </span>
          <span className="px-1 text-gray-200">⋮</span>
        </div>
      </div>
    </div>
  );
}