import { useState } from "react";
import { Outlet, Link, useNavigate, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  LogOut,
  Menu,
  X,
  Sun,
  Moon,
  Building2,
  Users,
  FileSpreadsheet,
  FileText,
  CheckSquare,
  ShoppingBag,
  Receipt,
  BarChart3,
  Activity,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import { useAuth } from "@/features/AUTH/context/AuthContext";
import { useTheme } from "@/shared/context/ThemeContext";

import { Button } from "@/shared/components/ui/button";
import { cn } from "@/lib/utils";
import toast from "react-hot-toast";

const Layout = () => {
  const { logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // 🔹 Navigation Items matching the VendorBridge ERP specs
  const navigation = [
    { name: "Dashboard", href: "/", icon: LayoutDashboard },
    { name: "Vendors", href: "/vendors", icon: Users },
    { name: "RFQ's", href: "/rfqs", icon: FileSpreadsheet },
    { name: "Quotations", href: "/quotations", icon: FileText },
    { name: "Approvals", href: "/approvals", icon: CheckSquare },
    { name: "Purchase Orders", href: "/purchase-orders", icon: ShoppingBag },
    { name: "Invoices", href: "/invoices", icon: Receipt },
    { name: "Reports", href: "/reports", icon: BarChart3 },
    { name: "Activity", href: "/activity", icon: Activity },
  ];

  // 🔹 Logout Handler
  const handleLogout = async () => {
    try {
      logout();
      navigate("/login");
    } catch {
      localStorage.clear();
      window.location.href = "/";
      toast.error("Session ended.");
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-background dark:bg-[#0B0D12] transition-colors duration-300">
      
      {/* ----------------- DESKTOP SIDEBAR ----------------- */}
      <aside className="hidden md:flex flex-col w-64 shrink-0 border-r border-border bg-white dark:bg-[#0B0D12] transition-colors duration-300">
        {/* Sidebar Header/Logo */}
        <div className="h-20 flex items-center px-6 border-b border-border">
          <Link to="/" className="group flex items-center gap-3 select-none">
            <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-primary text-white shadow-md shadow-primary/20 group-hover:scale-105 transition">
              <Building2 size={20} className="text-white" />
            </div>
            <div>
              <h1 className="font-bold text-base tracking-wide text-foreground dark:text-white">
                VENDORBRIDGE
              </h1>
              <span className="text-[10px] font-semibold tracking-widest text-primary uppercase">
                Admin Console
              </span>
            </div>
          </Link>
        </div>

        {/* Sidebar Menu Items */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {navigation.map((item) => {
            const isActive =
              item.href === "/"
                ? location.pathname === "/"
                : location.pathname.startsWith(item.href);

            return (
              <Link
                key={item.name}
                to={item.href}
                className={cn(
                  "relative group flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors duration-200",
                  isActive
                    ? "text-primary font-semibold"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50 dark:hover:bg-gray-800/30"
                )}
              >
                {/* Active Highlight Pill background */}
                {isActive && (
                  <motion.div
                    layoutId="active-sidebar-pill"
                    className="absolute inset-0 bg-primary/10 dark:bg-gray-800 rounded-xl"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    style={{ zIndex: -1 }}
                  />
                )}
                
                <item.icon 
                  size={18} 
                  className={cn(
                    "transition-colors",
                    isActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground"
                  )} 
                />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Sidebar Action Buttons Footer */}
        <div className="p-4 border-t border-border flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Button size="icon" variant="ghost" className="rounded-full" onClick={toggleTheme}>
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </Button>
            <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Theme</span>
          </div>

          <Button
            size="icon"
            variant="destructive"
            onClick={handleLogout}
            className="rounded-xl h-9 w-9 bg-rose-500/10 hover:bg-rose-500 text-rose-500 hover:text-white border border-rose-500/20 transition-all"
            title="Log Out"
          >
            <LogOut size={16} />
          </Button>
        </div>
      </aside>

      {/* ----------------- MOBILE HEADER & DRAWER ----------------- */}
      <div className="md:hidden w-full flex flex-col">
        <header className="sticky top-0 z-50 flex items-center justify-between h-16 px-4 border-b border-border bg-white/80 dark:bg-[#0B0D12]/80 backdrop-blur-xl">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 select-none">
            <div className="w-8 h-8 flex items-center justify-center rounded-lg bg-primary text-white">
              <Building2 size={16} />
            </div>
            <span className="font-bold text-sm tracking-wider text-foreground dark:text-white uppercase">
              VendorBridge
            </span>
          </Link>

          {/* Action Triggers */}
          <div className="flex items-center gap-2">
            <Button size="icon" variant="ghost" className="rounded-full h-8 w-8" onClick={toggleTheme}>
              {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
            </Button>

            <Button
              size="icon"
              variant="ghost"
              className="rounded-full h-8 w-8"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </Button>
          </div>
        </header>

        {/* Sliding Drawer Container */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="bg-white dark:bg-[#0f1118] border-b border-border overflow-hidden"
            >
              <div className="flex flex-col p-4 space-y-1">
                {navigation.map((item) => {
                  const isActive =
                    item.href === "/"
                      ? location.pathname === "/"
                      : location.pathname.startsWith(item.href);

                  return (
                    <Link
                      key={item.name}
                      to={item.href}
                      className={cn(
                        "flex items-center gap-3 p-2.5 rounded-xl text-sm transition-colors",
                        isActive
                          ? "bg-primary/10 text-primary font-semibold"
                          : "text-foreground dark:text-white hover:bg-muted"
                      )}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <item.icon size={18} className={isActive ? "text-primary" : "text-muted-foreground"} />
                      {item.name}
                    </Link>
                  );
                })}
                
                {/* Sign out mobile action */}
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-3 p-2.5 rounded-xl text-sm text-rose-500 hover:bg-rose-500/10 transition-colors w-full text-left"
                >
                  <LogOut size={18} />
                  <span>Logout</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ----------------- DYNAMIC PAGE CONTENT ----------------- */}
      <main className="flex-1 overflow-y-auto px-6 py-8 md:px-10 md:py-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="w-full h-full"
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
};

export default Layout;