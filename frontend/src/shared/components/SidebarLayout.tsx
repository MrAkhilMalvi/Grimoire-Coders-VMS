import React from "react";
import {
  Building2,
  LayoutDashboard,
  Users,
  FileSpreadsheet,
  FileText,
  CheckSquare,
  ShoppingBag,
  Receipt,
  BarChart3,
  Activity,
} from "lucide-react";

interface SidebarLayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function SidebarLayout({ children, activeTab, setActiveTab }: SidebarLayoutProps) {
  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "vendors", label: "Vendors", icon: Users },
    { id: "rfqs", label: "RFQ's", icon: FileSpreadsheet },
    { id: "quotations", label: "Quotations", icon: FileText },
    { id: "approvals", label: "Approvals", icon: CheckSquare },
    { id: "purchase-orders", label: "Purchase Orders", icon: ShoppingBag },
    { id: "invoices", label: "Invoices", icon: Receipt },
    { id: "reports", label: "Reports", icon: BarChart3 },
    { id: "activity", label: "Activity", icon: Activity },
  ];

  return (
    <div className="flex min-h-screen bg-[#09090b] text-zinc-100">
      {/* Sidebar */}
      <aside className="w-64 border-r border-zinc-800 bg-zinc-950/60 backdrop-blur-md p-6 flex flex-col justify-between shrink-0">
        <div>
          {/* Logo */}
          <div className="flex items-center gap-2.5 mb-8">
            <div className="p-2 bg-gradient-to-tr from-indigo-500 to-violet-500 rounded-xl">
              <Building2 className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold tracking-wider text-sm text-white">
              VendorBridge
            </span>
          </div>

          {/* Navigation */}
          <nav className="space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? "bg-gradient-to-r from-indigo-600/20 to-violet-600/20 text-indigo-400 border-l-2 border-indigo-500"
                      : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/50"
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? "text-indigo-400" : "text-zinc-400"}`} />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Footer info */}
        <div className="pt-4 border-t border-zinc-900 text-center">
          <p className="text-[11px] text-zinc-500">Procurement System v1.0</p>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-8 md:p-10 overflow-y-auto relative">
        {/* Glow Details */}
        <div className="absolute top-0 right-1/4 w-[30%] h-[30%] bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-[30%] h-[30%] bg-violet-500/5 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="relative z-10 max-w-6xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}