import { useState, useEffect } from "react";
import {
  Search,
  Plus,
  Filter,
  Eye,
  ShieldAlert,
  X,
  Mail,
  Phone,
  MapPin,
  CheckCircle,
} from "lucide-react";
import { vendorService } from "../services/vendorService";
import toast from "react-hot-toast";
import { Vendor } from "../types/vendor.types";

export default function VendorsScreen() {
  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState<
    "All" | "Active" | "Pending" | "Blocked"
  >("All");

  // Modal Control States
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [viewedVendor, setViewedVendor] = useState<Vendor | null>(null);

  // Form States for adding a vendor
  const [newVendor, setNewVendor] = useState<Omit<Vendor, "id">>({
    name: "",
    category: "Constructions",
    gst: "",
    contact: "",
    email: "",
    address: "",
    status: "Pending",
  });

  // Load vendors from the service on mount
  useEffect(() => {
    setVendors(vendorService.getVendors());
  }, []);

  // Sync internal state to localStorage
  const updateVendorsState = (updatedList: Vendor[]) => {
    setVendors(updatedList);
    vendorService.saveVendors(updatedList);
  };

  // Tab & Search Filtering logic
  const filteredVendors = vendors.filter((v) => {
    const matchesSearch =
      v.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.gst.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.category.toLowerCase().includes(searchQuery.toLowerCase());

    if (activeTab === "All") return matchesSearch;
    return v.status === activeTab && matchesSearch;
  });

  // Create/Add Operation Handler
  const handleAddVendor = (e: React.FormEvent) => {
    e.preventDefault();

    // Simple validation
    if (!newVendor.name || !newVendor.gst || !newVendor.contact) {
      toast.error("Please fill in all required fields.");
      return;
    }

    const createdVendor: Vendor = {
      ...newVendor,
      id: `v-${Date.now()}`,
    };

    const updatedList = [createdVendor, ...vendors];
    updateVendorsState(updatedList);

    // Reset Form
    setNewVendor({
      name: "",
      category: "Constructions",
      gst: "",
      contact: "",
      email: "",
      address: "",
      status: "Pending",
    });

    setIsAddModalOpen(false);
    toast.success("Vendor registered successfully!");
  };

  // Toggle Block Status Action Handler
  const handleToggleBlock = (id: string) => {
    const updatedList = vendors.map((vendor) => {
      if (vendor.id === id) {
        const isBlocked = vendor.status === "Blocked";
        const newStatus: Vendor["status"] = isBlocked ? "Active" : "Blocked";
        toast.success(
          isBlocked ? `${vendor.name} unblocked!` : `${vendor.name} blocked.`,
        );
        return { ...vendor, status: newStatus };
      }
      return vendor;
    });
    updateVendorsState(updatedList);

    // Synchronize current view details modal
    if (viewedVendor && viewedVendor.id === id) {
      setViewedVendor(updatedList.find((v) => v.id === id) || null);
    }
  };

  const getStatusStyle = (status: string) => {
    switch (status) {
      case "Active":
        return "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
      case "Pending":
        return "bg-amber-500/10 text-amber-400 border-amber-500/20";
      case "Blocked":
        return "bg-rose-500/10 text-rose-400 border-rose-500/20";
      default:
        return "bg-zinc-500/10 text-zinc-400 border-zinc-500/20";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Panel */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">
            Vendors
          </h1>
          <p className="text-zinc-400 text-sm mt-1">
            Manage supplier profiles and organizational registrations
          </p>
        </div>
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2.5 text-xs font-semibold bg-gradient-to-r from-indigo-600 to-violet-600 text-white rounded-xl hover:from-indigo-500 hover:to-violet-500 transition-all shadow-md shadow-indigo-500/10"
        >
          <Plus className="w-4 h-4" /> Add Vendor
        </button>
      </div>

      {/* Filters and Search Bar Container */}
      <div className="bg-zinc-900/40 border border-zinc-800/80 p-5 rounded-2xl backdrop-blur-md space-y-4 shadow-lg">
        <div className="flex flex-col md:flex-row items-center gap-4">
          {/* Search Input */}
          <div className="relative w-full md:flex-1 group">
            <Search className="absolute inset-y-0 left-3.5 my-auto text-zinc-500 group-focus-within:text-indigo-400 transition-colors w-4 h-4" />
            <input
              type="text"
              placeholder="Search suppliers by name, category, or GST status..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-zinc-950/60 border border-zinc-800/80 focus:border-indigo-500 rounded-xl pl-10 pr-4 py-3 text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all duration-200"
            />
          </div>

          {/* Inline Navigation Tabs */}
          <div className="flex bg-zinc-950/80 p-1 border border-zinc-800 rounded-xl shrink-0 w-full md:w-auto">
            {(["All", "Active", "Pending", "Blocked"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 md:flex-none px-4 py-2 text-xs font-semibold rounded-lg transition-all ${
                  activeTab === tab
                    ? "bg-zinc-800 text-white"
                    : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      

      {/* Vendors Table Layout */}
      <div className="bg-zinc-900/40 border border-zinc-800/80 rounded-2xl backdrop-blur-md shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-zinc-800 bg-zinc-950/20 text-xs text-zinc-400 font-semibold uppercase tracking-wider">
                <th className="px-6 py-4">Vendor Name</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">GST No.</th>
                <th className="px-6 py-4">Contact</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/60 text-sm text-zinc-300">
              {filteredVendors.length > 0 ? (
                filteredVendors.map((vendor) => (
                  <tr
                    key={vendor.id}
                    className="hover:bg-zinc-900/20 transition-colors"
                  >
                    <td className="px-6 py-4 font-semibold text-zinc-100">
                      {vendor.name}
                    </td>
                    <td className="px-6 py-4 text-zinc-400">
                      {vendor.category}
                    </td>
                    <td className="px-6 py-4 font-mono text-xs text-indigo-400">
                      {vendor.gst}
                    </td>
                    <td className="px-6 py-4 text-zinc-400">
                      {vendor.contact}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-block px-2.5 py-1 rounded-lg text-xs font-semibold border ${getStatusStyle(vendor.status)}`}
                      >
                        {vendor.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        {/* View action */}
                        <button
                          onClick={() => setViewedVendor(vendor)}
                          className="p-2 bg-zinc-950/40 hover:bg-zinc-850 border border-zinc-800 rounded-lg text-zinc-400 hover:text-indigo-400 transition-colors"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                        {/* Block action */}
                        <button
                          onClick={() => handleToggleBlock(vendor.id)}
                          className={`p-2 border rounded-lg transition-colors ${
                            vendor.status === "Blocked"
                              ? "bg-rose-500/10 text-rose-400 border-rose-500/20 hover:bg-rose-500/20"
                              : "bg-zinc-950/40 hover:bg-zinc-850 border-zinc-800 text-zinc-400 hover:text-rose-400"
                          }`}
                          title={
                            vendor.status === "Blocked"
                              ? "Unblock Vendor"
                              : "Block Vendor"
                          }
                        >
                          <ShieldAlert className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={6}
                    className="px-6 py-10 text-center text-zinc-500 text-sm"
                  >
                    No supplier profiles match the selected status or query.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ----------------- MODAL: VIEW VENDOR DETAILS ----------------- */}
      {viewedVendor && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-sm">
          <div className="w-full max-w-lg bg-zinc-900 border border-zinc-800 rounded-2xl p-6 text-zinc-100 shadow-2xl relative">
            <button
              onClick={() => setViewedVendor(null)}
              className="absolute top-4 right-4 p-1.5 hover:bg-zinc-800 rounded-lg text-zinc-400 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="space-y-6">
              {/* Profile Card Header */}
              <div>
                <span
                  className={`inline-block px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wide border ${getStatusStyle(viewedVendor.status)}`}
                >
                  {viewedVendor.status}
                </span>
                <h3 className="text-xl font-bold mt-2 text-white">
                  {viewedVendor.name}
                </h3>
                <p className="text-zinc-500 text-xs font-semibold uppercase tracking-wider">
                  {viewedVendor.category}
                </p>
              </div>

              {/* Data Blocks */}
              <div className="grid grid-cols-2 gap-4 border-t border-b border-zinc-800 py-4 text-xs">
                <div>
                  <span className="text-zinc-500 font-semibold block uppercase">
                    GST Number
                  </span>
                  <span className="text-indigo-400 font-semibold font-mono mt-0.5 block">
                    {viewedVendor.gst}
                  </span>
                </div>
                <div>
                  <span className="text-zinc-500 font-semibold block uppercase">
                    ID Reference
                  </span>
                  <span className="text-zinc-300 font-mono mt-0.5 block">
                    {viewedVendor.id}
                  </span>
                </div>
              </div>

              {/* Contact Information */}
              <div className="space-y-3.5 text-xs">
                <div className="flex items-center gap-3 text-zinc-300">
                  <Phone className="w-4 h-4 text-zinc-500 shrink-0" />
                  <span>{viewedVendor.contact}</span>
                </div>
                <div className="flex items-center gap-3 text-zinc-300">
                  <Mail className="w-4 h-4 text-zinc-500 shrink-0" />
                  <span>{viewedVendor.email}</span>
                </div>
                <div className="flex items-start gap-3 text-zinc-300">
                  <MapPin className="w-4 h-4 text-zinc-500 shrink-0 mt-0.5" />
                  <span>{viewedVendor.address}</span>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="flex gap-2 pt-4 border-t border-zinc-800">
                <button
                  type="button"
                  onClick={() => handleToggleBlock(viewedVendor.id)}
                  className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${
                    viewedVendor.status === "Blocked"
                      ? "bg-emerald-600/10 hover:bg-emerald-600 text-emerald-400 hover:text-white border border-emerald-500/20"
                      : "bg-rose-500/10 hover:bg-rose-500 text-rose-500 hover:text-white border border-rose-500/20"
                  }`}
                >
                  {viewedVendor.status === "Blocked"
                    ? "Unblock Vendor"
                    : "Block Vendor"}
                </button>
                <button
                  type="button"
                  onClick={() => setViewedVendor(null)}
                  className="flex-1 py-2 bg-zinc-800 hover:bg-zinc-750 text-zinc-400 hover:text-zinc-200 text-xs font-bold rounded-xl transition-all"
                >
                  Close Details
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ----------------- MODAL: REGISTER NEW VENDOR ----------------- */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-sm">
          <div className="w-full max-w-xl bg-zinc-900 border border-zinc-800 rounded-2xl p-6 text-zinc-100 shadow-2xl relative">
            <button
              onClick={() => setIsAddModalOpen(false)}
              className="absolute top-4 right-4 p-1.5 hover:bg-zinc-800 rounded-lg text-zinc-400 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <h3 className="text-lg font-bold text-white mb-4">
              Register Supplier Profile
            </h3>

            <form onSubmit={handleAddVendor} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Vendor Name */}
                <div className="space-y-1.5">
                  <label className="text-zinc-400 font-semibold uppercase tracking-wider block">
                    Vendor Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Enter registration name"
                    value={newVendor.name}
                    onChange={(e) =>
                      setNewVendor({ ...newVendor, name: e.target.value })
                    }
                    className="w-full bg-zinc-950 border border-zinc-800 focus:border-indigo-500 rounded-xl px-3.5 py-2.5 text-zinc-100 placeholder-zinc-600 focus:outline-none"
                  />
                </div>

                {/* GST Identification Number */}
                <div className="space-y-1.5">
                  <label className="text-zinc-400 font-semibold uppercase tracking-wider block">
                    GST Identification (GSTIN) *
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={15}
                    placeholder="e.g. 24ABCDE1234F1Z0"
                    value={newVendor.gst}
                    onChange={(e) =>
                      setNewVendor({
                        ...newVendor,
                        gst: e.target.value.toUpperCase(),
                      })
                    }
                    className="w-full bg-zinc-950 border border-zinc-800 focus:border-indigo-500 rounded-xl px-3.5 py-2.5 text-zinc-100 font-mono placeholder-zinc-600 focus:outline-none"
                  />
                </div>

                {/* Category Selector */}
                <div className="space-y-1.5">
                  <label className="text-zinc-400 font-semibold uppercase tracking-wider block">
                    Business Category
                  </label>
                  <select
                    value={newVendor.category}
                    onChange={(e) =>
                      setNewVendor({ ...newVendor, category: e.target.value })
                    }
                    className="w-full bg-zinc-950 border border-zinc-800 focus:border-indigo-500 rounded-xl px-3.5 py-2.5 text-zinc-100 focus:outline-none appearance-none cursor-pointer"
                  >
                    <option value="Constructions">Constructions</option>
                    <option value="IT Infrastructure">IT Infrastructure</option>
                    <option value="Logistics">Logistics</option>
                    <option value="Furniture">Furniture</option>
                  </select>
                </div>

                {/* Contact Phone */}
                <div className="space-y-1.5">
                  <label className="text-zinc-400 font-semibold uppercase tracking-wider block">
                    Contact Phone *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. +91 98765 43210"
                    value={newVendor.contact}
                    onChange={(e) =>
                      setNewVendor({ ...newVendor, contact: e.target.value })
                    }
                    className="w-full bg-zinc-950 border border-zinc-800 focus:border-indigo-500 rounded-xl px-3.5 py-2.5 text-zinc-100 placeholder-zinc-600 focus:outline-none"
                  />
                </div>
              </div>

              {/* Email Address */}
              <div className="space-y-1.5">
                <label className="text-zinc-400 font-semibold uppercase tracking-wider block">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="e.g. procurement@vendor.com"
                  value={newVendor.email}
                  onChange={(e) =>
                    setNewVendor({ ...newVendor, email: e.target.value })
                  }
                  className="w-full bg-zinc-950 border border-zinc-800 focus:border-indigo-500 rounded-xl px-3.5 py-2.5 text-zinc-100 placeholder-zinc-600 focus:outline-none"
                />
              </div>

              {/* Detailed Physical Address */}
              <div className="space-y-1.5">
                <label className="text-zinc-400 font-semibold uppercase tracking-wider block">
                  Detailed Physical Address
                </label>
                <textarea
                  rows={2}
                  placeholder="Street, Industrial Area, City, State, ZIP..."
                  value={newVendor.address}
                  onChange={(e) =>
                    setNewVendor({ ...newVendor, address: e.target.value })
                  }
                  className="w-full bg-zinc-950 border border-zinc-800 focus:border-indigo-500 rounded-xl px-3.5 py-2.5 text-zinc-100 placeholder-zinc-600 focus:outline-none resize-none"
                />
              </div>

              {/* Submit panel */}
              <div className="flex gap-2.5 pt-4 border-t border-zinc-800">
                <button
                  type="submit"
                  className="flex-1 py-3 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-bold rounded-xl shadow-lg transition-all"
                >
                  Register Vendor
                </button>
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="flex-1 py-3 bg-zinc-800 hover:bg-zinc-750 text-zinc-400 hover:text-zinc-200 font-bold rounded-xl transition-all"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
