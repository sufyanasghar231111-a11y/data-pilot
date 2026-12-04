import {
  RiHome4Line,
  RiBarChartLine,
  RiFileTextLine,
  RiDatabase2Line,
  RiTeamLine,
  RiSettings3Line,
  RiShoppingCartLine,
  RiBox3Line,
  RiMoneyDollarCircleLine,
  RiLineChartLine,
  RiCalendarLine,
  RiArrowDownSLine,
  RiArrowUpLine,
  RiArrowRightLine,
  RiMagicLine,
  RiUpload2Line,
  RiUserAddLine,
} from "@remixicon/react";

const sidebar = [
  { label: "Dashboard", icon: RiHome4Line, active: true },
  { label: "Analytics", icon: RiBarChartLine },
  { label: "Reports", icon: RiFileTextLine },
  { label: "Datasets", icon: RiDatabase2Line },
  { label: "Team", icon: RiTeamLine },
  { label: "Settings", icon: RiSettings3Line },
];

const stats = [
  { label: "Total Orders", value: "1,248", change: "12.5%", icon: RiShoppingCartLine, color: "text-violet-400 bg-violet-500/15" },
  { label: "Units Sold", value: "3,870", change: "15.2%", icon: RiBox3Line, color: "text-indigo-400 bg-indigo-500/15" },
  { label: "Revenue", value: "Rs. 854,320", change: "18.7%", icon: RiMoneyDollarCircleLine, color: "text-emerald-400 bg-emerald-500/15" },
  { label: "AOV", value: "Rs. 684", change: "5.1%", icon: RiLineChartLine, color: "text-purple-400 bg-purple-500/15" },
];

const activity = [
  { title: "New report generated", time: "2 minutes ago", icon: RiMagicLine, color: "text-indigo-400 bg-indigo-500/15" },
  { title: "Dataset processed", time: "5 minutes ago", icon: RiUpload2Line, color: "text-emerald-400 bg-emerald-500/15" },
  { title: "New team member", time: "10 minutes ago", icon: RiUserAddLine, color: "text-sky-400 bg-sky-500/15" },
];

// Chart data (viewBox 0 0 400 160)
const points: [number, number][] = [
  [0, 112], [28, 96], [50, 100], [80, 82], [110, 72], [140, 86], [170, 62],
  [200, 72], [230, 10], [260, 0], [290, 56], [320, 32], [350, 52], [385, 42], [400, 48],
];
const line = points.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x} ${y}`).join(" ");
const area = `${line} L400 160 L0 160 Z`;

export default function DashboardPreview() {
  return (
    <div className="relative">
      {/* Glow behind the card */}
      <div className="absolute -inset-6 -z-10 rounded-[40px] bg-indigo-600/20 blur-3xl" />

      <div className="flex overflow-hidden rounded-2xl border border-white/10 bg-[#0B1224] shadow-2xl shadow-indigo-950/50 ring-1 ring-indigo-500/20">
        {/* Sidebar */}
        <aside className="hidden w-36 shrink-0 border-r border-white/5 p-3 sm:block">
          <div className="mb-5 flex items-center gap-1.5 px-1">
            <div className="flex items-end gap-0.5">
              <span className="h-2 w-1 rounded-sm bg-indigo-400" />
              <span className="h-3 w-1 rounded-sm bg-indigo-500" />
              <span className="h-4 w-1 rounded-sm bg-indigo-600" />
            </div>
            <span className="text-xs font-bold text-white">DataPilot</span>
          </div>

          <nav className="space-y-1">
            {sidebar.map(({ label, icon: Icon, active }) => (
              <div
                key={label}
                className={`flex items-center gap-2 rounded-lg px-2.5 py-2 text-[10px] font-medium ${
                  active ? "bg-indigo-600 text-white" : "text-slate-400"
                }`}
              >
                <Icon size={14} />
                {label}
              </div>
            ))}
          </nav>
        </aside>

        {/* Main */}
        <div className="min-w-0 flex-1 p-4">
          {/* Header */}
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-white">Overview</h3>
            <div className="flex items-center gap-1.5 rounded-md border border-white/10 px-2 py-1 text-[9px] text-slate-300">
              <RiCalendarLine size={11} />
              Last 30 Days
              <RiArrowDownSLine size={11} />
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
            {stats.map(({ label, value, change, icon: Icon, color }) => (
              <div key={label} className="rounded-xl border border-white/5 bg-white/[0.03] p-2.5">
                <div className={`mb-2 flex h-7 w-7 items-center justify-center rounded-lg ${color}`}>
                  <Icon size={15} />
                </div>
                <p className="text-[9px] text-slate-400">{label}</p>
                <p className="truncate text-xs font-bold text-white">{value}</p>
                <p className="mt-0.5 flex items-center text-[9px] font-semibold text-emerald-400">
                  <RiArrowUpLine size={10} />
                  {change}
                </p>
              </div>
            ))}
          </div>

          {/* Chart + Activity */}
          <div className="mt-2 grid gap-2 lg:grid-cols-[1.6fr_1fr]">
            {/* Revenue trend */}
            <div className="rounded-xl border border-white/5 bg-white/[0.03] p-3">
              <div className="mb-2 flex items-center justify-between">
                <p className="text-[10px] font-semibold text-white">Revenue Trend</p>
                <span className="flex items-center text-[9px] text-slate-400">
                  This Period <RiArrowDownSLine size={11} />
                </span>
              </div>

              <div className="flex gap-2">
                <div className="flex h-28 flex-col justify-between py-0.5 text-[8px] text-slate-500">
                  <span>1M</span>
                  <span>750K</span>
                  <span>500K</span>
                  <span>250K</span>
                  <span>0</span>
                </div>

                <div className="flex-1">
                  <svg viewBox="0 0 400 160" preserveAspectRatio="none" className="h-28 w-full">
                    <defs>
                      <linearGradient id="revFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#6366f1" stopOpacity="0.5" />
                        <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    {[0, 40, 80, 120, 160].map((y) => (
                      <line key={y} x1="0" x2="400" y1={y} y2={y} stroke="white" strokeOpacity="0.05" />
                    ))}
                    <path d={area} fill="url(#revFill)" />
                    <path
                      d={line}
                      fill="none"
                      stroke="#818cf8"
                      strokeWidth="2.5"
                      strokeLinejoin="round"
                      strokeLinecap="round"
                      vectorEffect="non-scaling-stroke"
                    />
                  </svg>
                  <div className="mt-1 flex justify-between text-[8px] text-slate-500">
                    <span>Apr 1</span>
                    <span>Apr 7</span>
                    <span>Apr 14</span>
                    <span>Apr 21</span>
                    <span>Apr 30</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Recent activity */}
            <div className="rounded-xl border border-white/5 bg-white/[0.03] p-3">
              <div className="mb-2 flex items-center justify-between">
                <p className="text-[10px] font-semibold text-white">Recent Activity</p>
                <span className="flex items-center gap-0.5 text-[9px] text-indigo-400">
                  View All <RiArrowRightLine size={10} />
                </span>
              </div>

              <div className="space-y-2.5">
                {activity.map(({ title, time, icon: Icon, color }) => (
                  <div key={title} className="flex items-center gap-2">
                    <div className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${color}`}>
                      <Icon size={13} />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-[9px] font-medium text-white">{title}</p>
                      <p className="text-[8px] text-slate-500">{time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}