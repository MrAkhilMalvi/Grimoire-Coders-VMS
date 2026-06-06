import { useState } from "react";
import { CheckCircle2, Clock, Info, UserCheck, ShieldAlert, History } from "lucide-react";

export default function ActivityLogsScreen() {
  const [activeFilter, setActiveFilter] = useState<"All" | "RFQ" | "Approval" | "Invoice" | "Vendor">("All");

  const logs = [
    { type: "RFQ", desc: "RFQ published - office furniture Q2 sent to 3 vendors", time: "19 May 2026, 4:18 PM", icon: Info, color: "text-blue-400 bg-blue-500/10 border-blue-500/25" },
    { type: "Approval", desc: "Quotation selected - Infra supplying pvt ltd selected for office furniture Q2", time: "23 May 2026, 4:18 PM", icon: CheckCircle2, color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/25" },
    { type: "Approval", desc: "Approval pending - PO-2026-3088 awaiting L2 approval by Priya Shah", time: "22 May 2026, 9:43 AM", icon: Clock, color: "text-amber-400 bg-amber-500/10 border-amber-500/25" },
    { type: "Vendor", desc: "Vendor added - FastLog Transport registered and pending verification", time: "18 May 2026, 3:25 PM", icon: UserCheck, color: "text-violet-400 bg-violet-500/10 border-violet-500/25" },
    { type: "Invoice", desc: "Invoice PO-2024-3088 auto-generated after approval workflow", time: "22 May 2026, 10:15 AM", icon: Info, color: "text-indigo-400 bg-indigo-500/10 border-indigo-500/25" },
  ];

  const filteredLogs = logs.filter((log) => {
    if (activeFilter === "All") return true;
    return log.type === activeFilter;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">Activity &amp; Logs</h1>
        <p className="text-zinc-400 text-sm mt-1">Procurement audit trail and system changes</p>
      </div>

      {/* Filter Badges Bar */}
      <div className="flex flex-wrap gap-2 bg-zinc-900/40 border border-zinc-800 p-4 rounded-2xl backdrop-blur-md">
        {(["All", "RFQ", "Approval", "Invoice", "Vendor"] as const).map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`px-4 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
              activeFilter === filter
                ? "bg-zinc-800 border-zinc-700 text-white"
                : "bg-transparent border-transparent text-zinc-400 hover:text-zinc-200"
            }`}
          >
            {filter === "All" ? "All Logs" : `${filter}s`}
          </button>
        ))}
      </div>

      {/* Timeline List Display */}
      <div className="bg-zinc-900/40 border border-zinc-800 p-6 rounded-2xl backdrop-blur-md shadow-lg space-y-4">
        {filteredLogs.length > 0 ? (
          <div className="relative border-l border-zinc-800 ml-4 pl-6 space-y-6">
            {filteredLogs.map((log, index) => {
              const Icon = log.icon;
              return (
                <div key={index} className="relative group">
                  {/* Outer circle layout */}
                  <div className={`absolute -left-[35px] top-0.5 w-6.5 h-6.5 rounded-full border flex items-center justify-center ${log.color}`}>
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                  
                  {/* Details block */}
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-zinc-100 leading-tight tracking-wide group-hover:text-indigo-300 transition-colors">
                      {log.desc}
                    </p>
                    <span className="text-[10px] text-zinc-500 font-mono flex items-center gap-1">
                      <History className="w-3 h-3" /> {log.time}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-12 text-zinc-500 text-sm">
            No system activity logs found matching the selected filter
          </div>
        )}
      </div>
    </div>
  );
}