import { useState, useEffect } from "react";
import {
  Search,
  Plus,
  Eye,
  ShieldAlert,
  X,
  Mail,
  Phone,
  MapPin,
  Loader2,
  Edit2,
} from "lucide-react";
import {
  getVendors,
  addVendor,
  updateVendor,
  getVendorById,
  changeVendorStatus,
  getCategories,
} from "../services/vendorService";
import { IAddVendor, IUpdateVendor } from "../types/vendor.types";
import toast from "react-hot-toast";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";

export default function VendorsScreen() {
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [categories, setCategories] = useState<any[]>([]);
  const [loadingCategories, setLoadingCategories] = useState(false);

  // Tabs aligned with API statuses: Active | Inactive | Pending
  const [activeTab, setActiveTab] = useState<
    "All" | "Active" | "Pending" | "Inactive"
  >("All");

  // Modal Control States
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [isDetailsLoading, setIsDetailsLoading] = useState(false);
  const [viewedVendor, setViewedVendor] = useState<any | null>(null);
  const [editingVendorId, setEditingVendorId] = useState<number | null>(null);

  // Base Form Values Template
  const baseFormValues: IAddVendor = {
    category_id: "",
    company_name: "",
    gst_number: "",
    contact_person: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    country: "",
    status: false,
  };

  // Unified Form state matching IAddVendor & IUpdateVendor properties
  const [formData, setFormData] = useState<IAddVendor>(baseFormValues);

  // Get vendor list from API
  const fetchVendorsList = async () => {
    try {
      setLoading(true);
      const response = await getVendors();
      const data = Array.isArray(response) ? response : response?.data || [];
      setVendors(data);
    } catch (error: any) {
      toast.error(error?.message || "Failed to retrieve vendor catalog.");
    } finally {
      setLoading(false);
    }
  };

  // Get categories list from API
  const fetchCategories = async () => {
    try {
      setLoadingCategories(true);
      const res = await getCategories();
      setCategories(res.data || res.categories || res || []);
    } catch (error) {
      console.error("Error retrieving business categories:", error);
    } finally {
      setLoadingCategories(false);
    }
  };

  // Initialize data on mount
  useEffect(() => {
    const initializeData = async () => {
      await fetchCategories();
      await fetchVendorsList();
    };
    initializeData();
  }, []);

  const getCategoryName = (id?: number) => {
    if (!id) return "Uncategorized";
    const found = categories.find(
      (cat) => Number(cat.category_id) === Number(id),
    );
    return found ? found.category_name : ` ${id}`;
  };

  const filteredVendors = vendors.filter((v) => {
    const matchesSearch =
      (v.company_name?.toLowerCase() || "").includes(
        searchQuery.toLowerCase(),
      ) ||
      (v.gst_number?.toLowerCase() || "").includes(searchQuery.toLowerCase()) ||
      (v.contact_person?.toLowerCase() || "").includes(
        searchQuery.toLowerCase(),
      );

    if (activeTab === "All") return matchesSearch;

    const vendorStatus = v.status ? "Active" : "Inactive";

    return vendorStatus === activeTab && matchesSearch;
  });

  // Open modal for Registration Mode
  const handleOpenAddModal = () => {
    setEditingVendorId(null);
    setFormData(baseFormValues);
    setIsFormModalOpen(true);
  };

  // Open modal for Edit Mode
  const handleOpenEditModal = (vendor: any) => {
    setEditingVendorId(vendor.vendor_id);
    setFormData({
      category_id: vendor.category_id ?? 1,
      company_name: vendor.company_name ?? "",
      gst_number: vendor.gst_number ?? "",
      contact_person: vendor.contact_person ?? "",
      email: vendor.email ?? "",
      phone: vendor.phone ?? "",
      address: vendor.address ?? "",
      city: vendor.city ?? "",
      state: vendor.state ?? "",
      country: vendor.country ?? "",
      status: false,
    });
    setViewedVendor(null); // Close details modal if open
    setIsFormModalOpen(true);
  };

  // Handles both Create and Update operations
  const handleSaveVendor = async (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !formData.company_name ||
      !formData.gst_number ||
      !formData.contact_person ||
      !formData.phone
    ) {
      toast.error("Please fill in all required fields.");
      return;
    }

    try {
      if (editingVendorId !== null) {
        // Update Action
        const updatePayload: IUpdateVendor = {
          ...formData,
          vendor_id: editingVendorId,
        };
        await updateVendor(updatePayload);
        toast.success("Vendor details updated successfully.");
      } else {
        // Add Action
        await addVendor(formData);
        toast.success("Vendor registered successfully!");
      }

      setIsFormModalOpen(false);
      fetchVendorsList();
    } catch (error: any) {
      toast.error(error?.message || "Failed to save vendor profile.");
    }
  };

  const handleViewVendorDetails = async (vendor_id: string) => {
    try {
      setIsDetailsLoading(true);

      const response = await getVendorById(vendor_id);

      const detailedData = response?.data || response;

      setViewedVendor(detailedData);
    } catch (error: any) {
      toast.error(
        error?.message || "Could not retrieve detailed vendor profile.",
      );
    } finally {
      setIsDetailsLoading(false);
    }
  };

  const handleToggleStatus = async (
    vendor_id: number,
    currentStatus?: boolean,
  ) => {
    const targetStatus = !currentStatus;

    try {
      const payload = {
        vendor_id,
        status: targetStatus,
      };

      await changeVendorStatus(payload);

      toast.success(
        `Vendor status changed to ${targetStatus ? "Active" : "Blocked"}.`,
      );

      fetchVendorsList();

      if (viewedVendor && viewedVendor.id === vendor_id) {
        setViewedVendor((prev) =>
          prev
            ? {
                ...prev,
                status: targetStatus,
              }
            : null,
        );
      }
    } catch (error: any) {
      toast.error(error?.message || "Failed to update vendor status.");
    }
  };

  const getStatusStyle = (status?: string) => {
    switch (status) {
      case "Active":
        return "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-800 dark:text-emerald-400 border-emerald-200 dark:border-emerald-500/20";
      case "Pending":
        return "bg-amber-50 dark:bg-amber-500/10 text-amber-800 dark:text-amber-400 border-amber-200 dark:border-amber-500/20";
      case "Inactive":
        return "bg-rose-50 dark:bg-rose-500/10 text-rose-800 dark:text-rose-400 border-rose-200 dark:border-rose-500/20";
      default:
        return "bg-zinc-100 dark:bg-zinc-500/10 text-zinc-800 dark:text-zinc-400 border-zinc-200 dark:border-zinc-500/20";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Panel */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
            Vendors
          </h1>
          <p className="text-zinc-600 dark:text-zinc-400 text-sm mt-1">
            Manage supplier profiles and organizational registrations
          </p>
        </div>
        <button
          onClick={handleOpenAddModal}
          className="flex items-center gap-2 px-4 py-2.5 text-xs font-semibold bg-gradient-to-r from-indigo-600 to-violet-600 text-white rounded-xl hover:from-indigo-500 hover:to-violet-500 transition-all shadow-md shadow-indigo-500/10"
        >
          <Plus className="w-4 h-4" /> Add Vendor
        </button>
      </div>

      {/* Filters and Search Bar Container */}
      <div className="bg-white dark:bg-zinc-900/40 border border-zinc-200 dark:border-zinc-800/80 p-5 rounded-2xl backdrop-blur-md space-y-4 shadow-sm dark:shadow-lg">
        <div className="flex flex-col md:flex-row items-center gap-4">
          {/* Search Input */}
          <div className="relative w-full md:flex-1 group">
            <Search className="absolute inset-y-0 left-3.5 my-auto text-zinc-500 dark:text-zinc-500 group-focus-within:text-indigo-500 transition-colors w-4 h-4" />
            <input
              type="text"
              placeholder="Search suppliers by company, GSTIN, or representative name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-zinc-50 dark:bg-zinc-950/60 border border-zinc-200 dark:border-zinc-800/80 focus:border-indigo-500 dark:focus:border-indigo-500 rounded-xl pl-10 pr-4 py-3 text-sm text-zinc-900 dark:text-zinc-100 placeholder-zinc-500 dark:placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all duration-200"
            />
          </div>

          {/* Inline Navigation Tabs */}
          <div className="flex bg-zinc-100 dark:bg-zinc-950/80 p-1 border border-zinc-200 dark:border-zinc-800 rounded-xl shrink-0 w-full md:w-auto">
            {(["All", "Active", "Pending", "Inactive"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 md:flex-none px-4 py-2 text-xs font-semibold rounded-lg transition-all ${
                  activeTab === tab
                    ? "bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white shadow-sm"
                    : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200"
                }`}
              >
                {tab === "Inactive" ? "Blocked" : tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Vendors Table Layout */}
      <div className="bg-white dark:bg-zinc-900/40 border border-zinc-200 dark:border-zinc-800/80 rounded-2xl backdrop-blur-md shadow-sm dark:shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-950/20 text-xs text-zinc-600 dark:text-zinc-400 font-semibold uppercase tracking-wider">
                <th className="px-6 py-4">Vendor Name</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">GST No.</th>
                <th className="px-6 py-4">Contact No</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800/60 text-sm text-zinc-700 dark:text-zinc-300">
              {loading ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center">
                    <div className="flex flex-col items-center justify-center gap-2">
                      <Loader2 className="w-6 h-6 animate-spin text-indigo-600" />
                      <span className="text-zinc-500 dark:text-zinc-400 text-xs font-medium">
                        Fetching catalog...
                      </span>
                    </div>
                  </td>
                </tr>
              ) : filteredVendors.length > 0 ? (
                filteredVendors.map((vendor) => (
                  <tr
                    key={vendor.vendor_id}
                    className="hover:bg-zinc-50 dark:hover:bg-zinc-900/10 transition-colors"
                  >
                    <td className="px-6 py-4 font-bold text-zinc-900 dark:text-white">
                      {vendor.company_name}
                    </td>
                    <td className="px-6 py-4 text-zinc-700 dark:text-zinc-400 font-medium">
                      {getCategoryName(vendor.category_name)}
                    </td>
                    <td className="px-6 py-4 font-mono text-xs text-indigo-600 dark:text-indigo-400 font-semibold">
                      {vendor.gst_number}
                    </td>
                    <td className="px-6 py-4 text-zinc-700 dark:text-zinc-400 font-medium">
                      <div className="text-[14px] text-zinc-700 font-medium mt-0.5">
                        {vendor.phone}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-block px-2.5 py-1 rounded-lg text-xs font-semibold border ${getStatusStyle(
                          vendor.status ? "Active" : "Inactive",
                        )}`}
                      >
                        {vendor.status ? "Active" : "Blocked"}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        {/* View Action */}
                        <button
                          onClick={() => handleViewVendorDetails(vendor.id)}
                          className="p-2 bg-zinc-100 dark:bg-zinc-950 hover:bg-zinc-200 dark:hover:bg-zinc-800 border border-zinc-200 dark:border-zinc-850 rounded-lg text-zinc-600 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                          title="View Details"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                        {/* Edit Action */}
                        <button
                          onClick={() => handleOpenEditModal(vendor)}
                          className="p-2 bg-zinc-100 dark:bg-zinc-950 hover:bg-zinc-200 dark:hover:bg-zinc-800 border border-zinc-200 dark:border-zinc-850 rounded-lg text-zinc-600 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                          title="Edit Profile"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        {/* Toggle Active/Block Action */}
                        <button
                          onClick={() =>
                            handleToggleStatus(vendor.id, vendor.status)
                          }
                          className={`p-2 border rounded-lg transition-colors ${
                            vendor.status === "Inactive"
                              ? "bg-rose-50 dark:bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-200 dark:border-rose-500/20 hover:bg-rose-100 dark:hover:bg-rose-500/20"
                              : "bg-zinc-100 dark:bg-zinc-950 hover:bg-zinc-200 dark:hover:bg-zinc-800 border-zinc-200 dark:border-zinc-850 text-zinc-600 dark:text-zinc-400 hover:text-rose-600"
                          }`}
                          title={
                            vendor.status === "Inactive"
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
                    className="px-6 py-10 text-center text-zinc-500 dark:text-zinc-400 text-sm"
                  >
                    No supplier profiles match the selection criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ----------------- MODAL: VIEW DETAILS ----------------- */}
      {viewedVendor && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/60 backdrop-blur-sm">
          {isDetailsLoading ? (
            <div className="w-full max-w-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-12 text-center flex flex-col items-center justify-center gap-3">
              <Loader2 className="w-8 h-8 animate-spin text-indigo-600" />
              <p className="text-zinc-500 text-sm">Retrieving profile...</p>
            </div>
          ) : (
            <div className="w-full max-w-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 text-zinc-800 dark:text-zinc-100 shadow-2xl relative">
              <button
                onClick={() => setViewedVendor(null)}
                className="absolute top-4 right-4 p-1.5 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg text-zinc-400 dark:text-zinc-500 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="space-y-6">
                <div>
                  <span
                    className={`inline-block px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wide border ${getStatusStyle(viewedVendor.status)}`}
                  >
                    {viewedVendor.status ? "Active" : "Blocked"}
                  </span>
                  <h3 className="text-xl font-bold mt-2 text-zinc-900 dark:text-white">
                    {viewedVendor.company_name}
                  </h3>
                  <p className="text-zinc-500 dark:text-zinc-400 text-xs font-semibold uppercase tracking-wider">
                    {getCategoryName(viewedVendor.category_id)}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4 border-t border-b border-zinc-200 dark:border-zinc-800 py-4 text-xs">
                  <div>
                    <span className="text-zinc-500 dark:text-zinc-500 font-semibold block uppercase">
                      GST Number
                    </span>
                    <span className="text-indigo-600 dark:text-indigo-400 font-bold font-mono mt-0.5 block">
                      {viewedVendor.gst_number}
                    </span>
                  </div>
                  <div>
                    <span className="text-zinc-500 dark:text-zinc-500 font-semibold block uppercase">
                      Representative
                    </span>
                    <span className="text-zinc-700 dark:text-zinc-300 font-semibold mt-0.5 block">
                      {viewedVendor.contact_person}
                    </span>
                  </div>
                </div>

                {/* Contact Information */}
                <div className="space-y-3.5 text-xs">
                  <div className="flex items-center gap-3 text-zinc-800 dark:text-zinc-300">
                    <Phone className="w-4 h-4 text-zinc-500 dark:text-zinc-500 shrink-0" />
                    <span>{viewedVendor.phone}</span>
                  </div>
                  <div className="flex items-center gap-3 text-zinc-800 dark:text-zinc-300">
                    <Mail className="w-4 h-4 text-zinc-500 dark:text-zinc-500 shrink-0" />
                    <span>
                      {viewedVendor.email || "No email registration provided"}
                    </span>
                  </div>
                  <div className="flex items-start gap-3 text-zinc-800 dark:text-zinc-300">
                    <MapPin className="w-4 h-4 text-zinc-500 dark:text-zinc-500 shrink-0 mt-0.5" />
                    <span>
                      {viewedVendor.address && `${viewedVendor.address}, `}
                      {viewedVendor.city && `${viewedVendor.city}, `}
                      {viewedVendor.state && `${viewedVendor.state}, `}
                      {viewedVendor.country || ""}
                    </span>
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="flex gap-2 pt-4 border-t border-zinc-200 dark:border-zinc-800">
                  <button
                    type="button"
                    onClick={() =>
                      handleToggleStatus(
                        viewedVendor.vendor_id,
                        viewedVendor.status,
                      )
                    }
                    className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${
                      viewedVendor.status === "Inactive"
                        ? "bg-emerald-50 dark:bg-emerald-500/10 hover:bg-emerald-600 text-emerald-800 dark:text-emerald-400 hover:text-white border border-emerald-200 dark:border-emerald-500/20"
                        : "bg-rose-50 dark:bg-rose-500/10 hover:bg-rose-500 text-rose-800 dark:text-rose-400 border border-rose-200 dark:border-rose-500/20"
                    }`}
                  >
                    {viewedVendor.status === "Inactive"
                      ? "Unblock Vendor"
                      : "Block Vendor"}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleOpenEditModal(viewedVendor)}
                    className="flex-1 py-2 bg-indigo-50 hover:bg-indigo-100 dark:bg-indigo-900/20 text-indigo-700 dark:text-indigo-400 text-xs font-bold rounded-xl border border-indigo-200 dark:border-indigo-500/30 transition-all"
                  >
                    Edit Profile
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ----------------- MODAL: REGISTER / UPDATE NEW VENDOR ----------------- */}
      {isFormModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/60 backdrop-blur-sm">
          <div className="w-full max-w-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 text-zinc-850 dark:text-zinc-100 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setIsFormModalOpen(false)}
              className="absolute top-4 right-4 p-1.5 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg text-zinc-500 dark:text-zinc-500 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-4">
              {editingVendorId !== null
                ? "Modify Supplier Profile"
                : "Register Supplier Profile"}
            </h3>

            <form onSubmit={handleSaveVendor} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Vendor Name */}
                <div className="space-y-1.5">
                  <label className="text-zinc-600 dark:text-zinc-400 font-bold uppercase tracking-wider block">
                    Company Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Enter registration name"
                    value={formData.company_name}
                    onChange={(e) =>
                      setFormData({ ...formData, company_name: e.target.value })
                    }
                    className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-850 focus:border-indigo-500 dark:focus:border-indigo-500 rounded-xl px-3.5 py-2.5 text-zinc-900 dark:text-zinc-100 placeholder-zinc-500 dark:placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  />
                </div>

                {/* GST Identification Number */}
                <div className="space-y-1.5">
                  <label className="text-zinc-600 dark:text-zinc-400 font-bold uppercase tracking-wider block">
                    GST Identification (GSTIN) *
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={15}
                    placeholder="e.g. 24ABCDE1234F1Z0"
                    value={formData.gst_number}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        gst_number: e.target.value.toUpperCase(),
                      })
                    }
                    className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-850 focus:border-indigo-500 dark:focus:border-indigo-500 rounded-xl px-3.5 py-2.5 text-zinc-900 dark:text-zinc-100 font-mono placeholder-zinc-500 dark:placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  />
                </div>

                {/* Category Selector */}
                <div className="space-y-1.5">
                  <label className="text-zinc-600 dark:text-zinc-400 font-bold uppercase tracking-wider block">
                    Business Category
                  </label>
                  <Select
                    value={formData.category_id?.toString()}
                    onValueChange={(value) =>
                      setFormData((prev) => ({
                        ...prev,
                        category_id: value,
                      }))
                    }
                  >
                    <SelectTrigger className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-850 focus:ring-indigo-500 focus:border-indigo-500 rounded-xl px-3.5 py-2.5 h-[38px]">
                      <SelectValue placeholder="Select Category" />
                    </SelectTrigger>

                    <SelectContent className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl shadow-lg">
                      {loadingCategories ? (
                        <div className="p-2 text-center text-zinc-500 text-xs flex items-center justify-center gap-2">
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          <span>Loading...</span>
                        </div>
                      ) : categories.length > 0 ? (
                        categories.map((category) => (
                          <SelectItem
                            key={category.category_id}
                            value={category.category_id.toString()}
                            className="hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-800 dark:text-zinc-100 cursor-pointer rounded-lg text-xs"
                          >
                            {category.category_name}
                          </SelectItem>
                        ))
                      ) : (
                        <div className="p-2 text-center text-zinc-500 text-xs">
                          No categories found
                        </div>
                      )}
                    </SelectContent>
                  </Select>
                </div>

                {/* Contact Representative */}
                <div className="space-y-1.5">
                  <label className="text-zinc-600 dark:text-zinc-400 font-bold uppercase tracking-wider block">
                    Contact Person *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Enter representative's name"
                    value={formData.contact_person}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        contact_person: e.target.value,
                      })
                    }
                    className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-850 focus:border-indigo-500 dark:focus:border-indigo-500 rounded-xl px-3.5 py-2.5 text-zinc-900 dark:text-zinc-100 placeholder-zinc-500 dark:placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  />
                </div>

                {/* Contact Phone */}
                <div className="space-y-1.5">
                  <label className="text-zinc-600 dark:text-zinc-400 font-bold uppercase tracking-wider block">
                    Contact Phone *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. +91 98765 43210"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-850 focus:border-indigo-500 dark:focus:border-indigo-500 rounded-xl px-3.5 py-2.5 text-zinc-900 dark:text-zinc-100 placeholder-zinc-500 dark:placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  />
                </div>

                {/* Email Address */}
                <div className="space-y-1.5">
                  <label className="text-zinc-600 dark:text-zinc-400 font-bold uppercase tracking-wider block">
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="e.g. procurement@vendor.com"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-850 focus:border-indigo-500 dark:focus:border-indigo-500 rounded-xl px-3.5 py-2.5 text-zinc-900 dark:text-zinc-100 placeholder-zinc-500 dark:placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  />
                </div>
              </div>

              {/* Geographic Info */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div className="space-y-1.5">
                  <label className="text-zinc-600 dark:text-zinc-400 font-bold uppercase tracking-wider block">
                    City
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Mumbai"
                    value={formData.city}
                    onChange={(e) =>
                      setFormData({ ...formData, city: e.target.value })
                    }
                    className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-850 focus:border-indigo-500 dark:focus:border-indigo-500 rounded-xl px-3.5 py-2.5 text-zinc-900 dark:text-zinc-100 placeholder-zinc-500 dark:placeholder-zinc-600"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-zinc-600 dark:text-zinc-400 font-bold uppercase tracking-wider block">
                    State
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Maharashtra"
                    value={formData.state}
                    onChange={(e) =>
                      setFormData({ ...formData, state: e.target.value })
                    }
                    className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-850 focus:border-indigo-500 dark:focus:border-indigo-500 rounded-xl px-3.5 py-2.5 text-zinc-900 dark:text-zinc-100 placeholder-zinc-500 dark:placeholder-zinc-600"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-zinc-600 dark:text-zinc-400 font-bold uppercase tracking-wider block">
                    Country
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. India"
                    value={formData.country}
                    onChange={(e) =>
                      setFormData({ ...formData, country: e.target.value })
                    }
                    className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-850 focus:border-indigo-500 dark:focus:border-indigo-500 rounded-xl px-3.5 py-2.5 text-zinc-900 dark:text-zinc-100 placeholder-zinc-500 dark:placeholder-zinc-600"
                  />
                </div>
              </div>

              {/* Detailed Physical Address */}
              <div className="space-y-1.5">
                <label className="text-zinc-600 dark:text-zinc-400 font-bold uppercase tracking-wider block">
                  Detailed Physical Address
                </label>
                <textarea
                  rows={2}
                  placeholder="Street, Industrial Area, State, ZIP..."
                  value={formData.address}
                  onChange={(e) =>
                    setFormData({ ...formData, address: e.target.value })
                  }
                  className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-850 focus:border-indigo-500 dark:focus:border-indigo-500 rounded-xl px-3.5 py-2.5 text-zinc-900 dark:text-zinc-100 placeholder-zinc-500 dark:placeholder-zinc-600 focus:outline-none resize-none focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>

              {/* Submit Panel */}
              <div className="flex gap-2.5 pt-4 border-t border-zinc-200 dark:border-zinc-800">
                <button
                  type="submit"
                  className="flex-1 py-3 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-bold rounded-xl shadow-lg transition-all"
                >
                  {editingVendorId !== null
                    ? "Update Profile"
                    : "Register Vendor"}
                </button>
                <button
                  type="button"
                  onClick={() => setIsFormModalOpen(false)}
                  className="flex-1 py-3 bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200 font-bold rounded-xl transition-all"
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
