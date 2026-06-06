import { useState } from "react";
import { BarChart3, TrendingUp, Users, AlertCircle, FileSpreadsheet, Calendar } from "lucide-react";

export default function ReportsScreen() {
  const [selectedMonth, setSelectedMonth] = useState("May 2026");

  const kpis = [
    { label: "Total Spend", value: "₹12.4 L", desc: "Current Fiscal Year", icon: TrendingUp, color: "text-blue-400 border-blue-500/20 bg-blue-500/5" },
    { label: "Active Vendors", value: "28", desc: "Verified Registered", icon: Users, color: "text-emerald-400 border-emerald-500/20 bg-emerald-500/5" },
    { label: "PO Fulfillment", value: "94%", desc: "Within SLA Timeline", icon: BarChart3, color: "text-amber-400 border-amber-500/20 bg-amber-500/5" },
    { label: "Overdue Invoices", value: "3", desc: "Awaiting Action", icon: AlertCircle, color: "text-rose-400 border-rose-500/20 bg-rose-500/5" },
  ];

  const categorySpend = [
    { category: "IT Hardware", spend: "₹4.8L", pct: 85, color: "bg-blue-500" },
    { category: "Furniture", spend: "₹3.2L", pct: 60, color: "bg-emerald-500" },
    { category: "Stationery", spend: "₹2.1L", pct: 40, color: "bg-amber-500" },
    { category: "Logistics", spend: "₹2.3L", pct: 45, color: "bg-violet-500" },
  ];

  const topVendors = [
    { name: "TechCore Ltd", spend: "₹4,20,000", pos: 6 },
    { name: "Infra Supplies Pvt Ltd", spend: "₹2,10,000", pos: 4 },
    { name: "FastLog Transport", spend: "₹1,90,000", pos: 3 },
  ];

  const monthlyTrend = [
    { month: "Dec", val: "h-[30%]" },
    { month: "Jan", val: "h-[50%]" },
    { month: "Feb", val: "h-[40%]" },
    { month: "Mar", val: "h-[65%]" },
    { month: "Apr", val: "h-[55%]" },
    { month: "May", val: "h-[90%] bg-indigo-500" },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">Reports &amp; Analytics</h1>
          <p className="text-zinc-400 text-sm mt-1">Procurement Insights — {selectedMonth}</p>
        </div>
        
        {/* Actions panel */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-zinc-300">
            <Calendar className="w-3.5 h-3.5 text-zinc-400" />
            <span>May 2026</span>
          </div>
          <button className="px-4 py-2 text-xs font-semibold bg-zinc-900 hover:bg-zinc-850 border border-zinc-850 text-zinc-300 hover:text-white rounded-xl transition-all flex items-center gap-1.5">
            <FileSpreadsheet className="w-3.5 h-3.5" /> Export Report
          </button>
        </div>
      </div>

      {/* KPI Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi, idx) => {
          const Icon = kpi.icon;
          return (
            <div key={idx} className={`border p-5 rounded-2xl backdrop-blur-md shadow-lg ${kpi.color}`}>
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider">{kpi.label}</p>
                  <p className="text-2xl font-extrabold text-white mt-1.5">{kpi.value}</p>
                </div>
                <Icon className="w-5 h-5 opacity-80" />
              </div>
              <p className="text-[10px] text-zinc-500 mt-2">{kpi.desc}</p>
            </div>
          );
        })}
      </div>

      {/* Analytics Visual Grid Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Spend by Category */}
        <div className="lg:col-span-6 bg-zinc-900/40 border border-zinc-800 p-6 rounded-2xl backdrop-blur-md">
          <h3 className="text-xs uppercase tracking-wider text-zinc-300 font-bold mb-6">Spend By Category</h3>
          <div className="space-y-5">
            {categorySpend.map((cs, idx) => (
              <div key={idx} className="space-y-2">
                <div className="flex justify-between text-xs font-medium">
                  <span className="text-zinc-300">{cs.category}</span>
                  <span className="text-zinc-400 font-semibold">{cs.spend}</span>
                </div>
                {/* Custom bar chart progress item */}
                <div className="w-full bg-zinc-950/60 rounded-full h-2 overflow-hidden border border-zinc-900">
                  <div className={`h-full ${cs.color} rounded-full`} style={{ width: `${cs.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Top Vendors and Monthly Trend Stack */}
        <div className="lg:col-span-6 space-y-6">
          {/* Top Vendors Table */}
          <div className="bg-zinc-900/40 border border-zinc-800 p-6 rounded-2xl backdrop-blur-md">
            <h3 className="text-xs uppercase tracking-wider text-zinc-300 font-bold mb-4">Top Vendors By Spend</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-zinc-850 text-zinc-400 uppercase tracking-wide">
                    <th className="pb-3 font-semibold">Vendor</th>
                    <th className="pb-3 font-semibold text-center">Spend (₹)</th>
                    <th className="pb-3 font-semibold text-right">POs</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-850/40 text-zinc-300">
                  {topVendors.map((vendor, idx) => (
                    <tr key={idx} className="hover:bg-zinc-900/10">
                      <td className="py-3 font-semibold text-zinc-200">{vendor.name}</td>
                      <td className="py-3 text-center font-mono">{vendor.spend}</td>
                      <td className="py-3 text-right font-medium text-indigo-400">{vendor.pos}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Monthly Trend Mini Bar Chart */}
          <div className="bg-zinc-900/40 border border-zinc-800 p-6 rounded-2xl backdrop-blur-md">
            <h3 className="text-xs uppercase tracking-wider text-zinc-300 font-bold mb-6">Monthly Spending Trend</h3>
            <div className="h-28 flex items-end justify-between gap-4 px-2">
              {monthlyTrend.map((t, idx) => (
                <div key={idx} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                  <div className={`w-full rounded-t-md bg-indigo-500/30 group-hover:bg-indigo-500/50 transition-colors ${t.val}`} />
                  <span className="text-[10px] text-zinc-500 font-medium">{t.month}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}