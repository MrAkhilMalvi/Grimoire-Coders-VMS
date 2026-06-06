import { FileSpreadsheet, CheckSquare, ShoppingBag, AlertTriangle, ArrowUpRight } from "lucide-react";

interface DashboardScreenProps {
  onNavigate: (tab: string) => void;
}

export default function DashboardScreen({ onNavigate }: DashboardScreenProps) {
  const stats = [
    { label: "Active RFQs", value: "12", icon: FileSpreadsheet, color: "text-indigo-400" },
    { label: "Pending Approvals", value: "5", icon: CheckSquare, color: "text-violet-400" },
    { label: "POs This Month", value: "$2.3K", icon: ShoppingBag, color: "text-emerald-400" },
    { label: "Overdue Invoices", value: "3", icon: AlertTriangle, color: "text-rose-400" },
  ];

  const recentOrders = [
    { po: "PO1", vendor: "Infra Suppliers Pvt Ltd", amount: "$8,900", status: "Approved" },
    { po: "PO2", vendor: "Tech Core LTD", amount: "$4,500", status: "Pending" },
    { po: "PO3", vendor: "Office Depot Co.", amount: "$2,400", status: "Draft" },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">Dashboard</h1>
        <p className="text-zinc-400 text-sm mt-1">
          Welcome back, <span className="text-indigo-400 font-medium">Procurement Officer</span> — Today's Overview
        </p>
      </div>

      {/* Analytics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div key={i} className="bg-zinc-900/40 border border-zinc-800/80 p-5 rounded-2xl backdrop-blur-md shadow-lg flex items-center justify-between">
              <div>
                <p className="text-xs text-zinc-400 uppercase tracking-wider font-semibold">{stat.label}</p>
                <p className="text-2xl font-bold text-white mt-1">{stat.value}</p>
              </div>
              <div className="p-3 bg-zinc-950/50 rounded-xl border border-zinc-800/40">
                <Icon className={`w-5 h-5 ${stat.color}`} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Grid: Split Table & Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Table Panel */}
        <div className="bg-zinc-900/40 border border-zinc-800/80 p-6 rounded-2xl backdrop-blur-md flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-sm uppercase tracking-wider text-zinc-300 font-semibold">Recent Purchase Orders</h3>
              <button className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1">
                View All <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-zinc-800 text-xs text-zinc-400">
                    <th className="pb-3 font-medium">PO#</th>
                    <th className="pb-3 font-medium">Vendor</th>
                    <th className="pb-3 font-medium">Amount</th>
                    <th className="pb-3 font-medium text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800 text-sm text-zinc-300">
                  {recentOrders.map((order, index) => (
                    <tr key={index} className="hover:bg-zinc-900/30 transition-colors">
                      <td className="py-3 font-medium text-indigo-400">{order.po}</td>
                      <td className="py-3 text-zinc-200">{order.vendor}</td>
                      <td className="py-3">{order.amount}</td>
                      <td className="py-3 text-right">
                        <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                          order.status === "Approved" ? "bg-emerald-500/10 text-emerald-400" :
                          order.status === "Pending" ? "bg-amber-500/10 text-amber-400" :
                          "bg-zinc-500/10 text-zinc-400"
                        }`}>
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* SVG Spend Trend Graphic Panel */}
        <div className="bg-zinc-900/40 border border-zinc-800/80 p-6 rounded-2xl backdrop-blur-md">
          <h3 className="text-sm uppercase tracking-wider text-zinc-300 font-semibold mb-4">Spending Trends (Last 6 Months)</h3>
          <div className="h-44 w-full flex items-end justify-center">
            {/* Elegant SVG Line & Bar chart visualization */}
            <svg viewBox="0 0 400 150" className="w-full h-full text-indigo-500">
              <defs>
                <linearGradient id="chart-grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="rgb(99, 102, 241)" stopOpacity="0.2"/>
                  <stop offset="100%" stopColor="rgb(99, 102, 241)" stopOpacity="0"/>
                </linearGradient>
              </defs>
              {/* Grid lines */}
              <line x1="0" y1="30" x2="400" y2="30" stroke="#1f2937" strokeDasharray="3" />
              <line x1="0" y1="80" x2="400" y2="80" stroke="#1f2937" strokeDasharray="3" />
              <line x1="0" y1="130" x2="400" y2="130" stroke="#1f2937" />
              {/* Fill Gradient */}
              <path d="M 10,130 L 10,80 Q 90,40 170,90 T 330,20 L 390,50 L 390,130 Z" fill="url(#chart-grad)" />
              {/* Stroke Line */}
              <path d="M 10,80 Q 90,40 170,90 T 330,20 L 390,50" fill="none" stroke="currentColor" strokeWidth="3" />
              {/* Dots */}
              <circle cx="10" cy="80" r="4" fill="#6366f1" />
              <circle cx="170" cy="90" r="4" fill="#a78bfa" />
              <circle cx="330" cy="20" r="4" fill="#6366f1" />
            </svg>
          </div>
          <div className="flex justify-between text-[11px] text-zinc-500 mt-2 px-1">
            <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span>
          </div>
        </div>
      </div>

      {/* Quick Action Navigation Footer */}
      <div className="border-t border-zinc-800/80 pt-6 flex flex-wrap gap-4">
        <button 
          onClick={() => onNavigate("rfqs")}
          className="px-5 py-2.5 text-xs font-semibold bg-gradient-to-r from-indigo-600 to-violet-600 text-white rounded-xl shadow-md shadow-indigo-500/10 hover:from-indigo-500 hover:to-violet-500 transition-all transform hover:scale-[1.01]"
        >
          + Create New RFQ
        </button>
        <button 
          onClick={() => onNavigate("vendors")}
          className="px-5 py-2.5 text-xs font-semibold bg-zinc-900 border border-zinc-800 hover:bg-zinc-850 text-zinc-100 rounded-xl transition-all"
        >
          Add Supplier Profile
        </button>
        <button 
          onClick={() => onNavigate("invoices")}
          className="px-5 py-2.5 text-xs font-semibold bg-zinc-900 border border-zinc-800 hover:bg-zinc-850 text-zinc-100 rounded-xl transition-all"
        >
          Manage Invoices
        </button>
      </div>
    </div>
  );
}