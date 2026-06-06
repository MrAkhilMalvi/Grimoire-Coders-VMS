import { useEffect, useState } from "react";
import {
  Plus,
  Trash2,
  HardDriveUpload,
  Check,
  ArrowRight,
  ArrowLeft,
  Send,
  Save,
} from "lucide-react";
import toast from "react-hot-toast";
import { Label } from "@/shared/components/ui/label";
import { getVendors } from "@/features/VENDORS/services/vendorService";
import { addRFQ, assignVendorToRFQ } from "../services/rfqService";

export default function CreateRFQScreen() {
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3>(1);

  // Form State parameters
  const [title, setTitle] = useState("Office Furniture Procurement Q3");
  const [category, setCategory] = useState("Furniture");
  const [deadline, setDeadline] = useState("2026-06-15");
  const [vendors, setVendors] = useState<any[]>([]);
  const [assignedVendors, setAssignedVendors] = useState<string[]>([]);
  const [description, setDescription] = useState(
    "Ergonomic chairs and standing desks for 2nd floor",
  );

  // Dynamic state arrays for Line Items
  const [lineItems, setLineItems] = useState([
    { id: "", item: "", qty: 0, unit: "" },
  ]);

  useEffect(() => {
    fetchVendors();
  }, []);

  const fetchVendors = async () => {
    try {
      const response = await getVendors();
      console.log(response.data);

      if (response?.success) {
        setVendors(response.data || []);
      }
    } catch (error) {
      toast.error("Failed to load vendors");
    }
  };

  // Step 1 Validation & Next
  const handleNextToItems = () => {
    if (!title.trim() || !deadline || !description.trim()) {
      toast.error("Please fill in all general specifications.");
      return;
    }
    setCurrentStep(2);
  };

  // Step 2 Validation & Next
  const handleNextToVendors = () => {
    if (lineItems.length === 0) {
      toast.error("Please specify at least one line item.");
      return;
    }
    const emptyItems = lineItems.some((li) => !li.item.trim() || li.qty <= 0);
    if (emptyItems) {
      toast.error(
        "Please ensure all line items have valid descriptions and quantities.",
      );
      return;
    }
    setCurrentStep(3);
  };

  // Line Item Handlers
  const handleAddLineItem = () => {
    setLineItems([
      ...lineItems,
      { id: `li-${Date.now()}`, item: "", qty: 1, unit: "NOS" },
    ]);
  };

  const handleUpdateLineItem = (
    id: string,
    field: keyof any,
    value: any,
  ) => {
    setLineItems(
      lineItems.map((item) =>
        item.id === id ? { ...item, [field]: value } : item,
      ),
    );
  };

  const handleRemoveLineItem = (id: string) => {
    setLineItems(lineItems.filter((item) => item.id !== id));
  };

  const handleToggleVendor = (vendorId: string, vendorName: string) => {
    if (assignedVendors.includes(vendorId)) {
      setAssignedVendors(assignedVendors.filter((v) => v !== vendorId));

      toast.success(`Removed ${vendorName}`);
    } else {
      setAssignedVendors([...assignedVendors, vendorId]);

      toast.success(`Assigned ${vendorName}`);
    }
  };
  const handleSaveRFQ = async () => {
    try {
      const payload = {
        title,
        description,
        deadline,
        attachment_url: "",
        items: lineItems.map((item) => ({
          item_name: item.item,
          quantity: item.qty,
          unit: item.unit,
        })),
      };

      const response = await addRFQ(payload);

      if (!response?.success) {
        throw new Error(response?.message);
      }

      console.log(response.rfq_id);
      

      const rfqId = response.rfq_id;

await assignVendorToRFQ({
  rfq_id: rfqId,
  vendor_id: assignedVendors,
});

      toast.success("RFQ Created Successfully");

      setCurrentStep(1);
      setTitle("");
      setDescription("");
      setLineItems([]);
      setAssignedVendors([]);
    } catch (error: any) {
      toast.error(error?.message || "Failed to create RFQ");
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">
          Create RFQ
        </h1>
        <p className="text-zinc-400 text-sm mt-1">
          Initiate structured procurement request workflows
        </p>
      </div>

      {/* Progress Stepper Wizard (Interactive Tracker) */}
      <div className="bg-zinc-900/40 border border-zinc-800/80 p-5 rounded-2xl backdrop-blur-md max-w-2xl mx-auto shadow-md">
        <div className="flex items-center justify-between relative">
          <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-0.5 bg-zinc-800 z-0 mx-6" />
          {([1, 2, 3] as const).map((step) => (
            <button
              key={step}
              type="button"
              disabled={step > currentStep}
              onClick={() => setCurrentStep(step)}
              className="flex flex-col items-center z-10 focus:outline-none disabled:cursor-not-allowed"
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                  currentStep >= step
                    ? "bg-gradient-to-r from-indigo-500 to-violet-500 text-white ring-4 ring-indigo-500/10"
                    : "bg-zinc-950 border border-zinc-800 text-zinc-500"
                }`}
              >
                {currentStep > step ? <Check className="w-4 h-4" /> : step}
              </div>
              <span
                className={`text-[10px] uppercase font-bold mt-2 tracking-wider transition-colors ${
                  currentStep === step ? "text-indigo-400" : "text-zinc-500"
                }`}
              >
                {step === 1 ? "Details" : step === 2 ? "Items" : "Vendors"}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* stepper conditions */}
      <div className="w-full max-w-4xl mx-auto">
        {/* --- STEP 1: DETAILS STATE --- */}
        {currentStep === 1 && (
          <div className="bg-zinc-900/40 border border-zinc-800/80 p-6 rounded-2xl backdrop-blur-md space-y-4 shadow-lg">
            <h3 className="text-sm uppercase tracking-wider text-zinc-300 font-semibold mb-2">
              Step 1: General Specifications
            </h3>

            <div className="space-y-1.5">
              <Label
                htmlFor="rfqTitle"
                className="text-gray-400 text-xs font-medium uppercase tracking-wider"
              >
                RFQ Title
              </Label>
              <input
                id="rfqTitle"
                type="text"
                placeholder="Enter RFQ Title (e.g. Office Furniture Procurement Q3)"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-zinc-950/60 border border-zinc-800 focus:border-indigo-500 rounded-xl px-4 py-3 text-zinc-100 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all text-sm"
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label
                  htmlFor="category"
                  className="text-gray-400 text-xs font-medium uppercase tracking-wider"
                >
                  Category
                </Label>
                <select
                  id="category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-zinc-950/60 border border-zinc-800 focus:border-indigo-500 rounded-xl px-4 py-3 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all text-sm appearance-none cursor-pointer"
                >
                  <option value="Furniture">Furniture</option>
                  <option value="IT Infrastructure">IT Infrastructure</option>
                  <option value="Logistics">Logistics</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <Label
                  htmlFor="deadline"
                  className="text-gray-400 text-xs font-medium uppercase tracking-wider"
                >
                  Submission Deadline
                </Label>
                <input
                  id="deadline"
                  type="date"
                  value={deadline}
                  onChange={(e) => setDeadline(e.target.value)}
                  className="w-full bg-zinc-950/60 border border-zinc-800 focus:border-indigo-500 rounded-xl px-4 py-3 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all text-sm"
                  required
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label
                htmlFor="description"
                className="text-gray-400 text-xs font-medium uppercase tracking-wider"
              >
                Project Scope / Description
              </Label>
              <textarea
                id="description"
                rows={4}
                placeholder="Describe procurement specifications, terms, and requirements..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-zinc-950/60 border border-zinc-800 focus:border-indigo-500 rounded-xl px-4 py-3 text-zinc-100 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all text-sm resize-none"
              />
            </div>

            <div className="pt-4 border-t border-zinc-800/60 flex justify-end">
              <button
                type="button"
                onClick={handleNextToItems}
                className="px-5 py-2.5 text-xs font-semibold bg-gradient-to-r from-indigo-600 to-violet-600 text-white rounded-xl shadow-md hover:from-indigo-500 hover:to-violet-500 transition-all flex items-center gap-1.5"
              >
                Configure Line Items <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* --- STEP 2: LINE ITEMS STATE --- */}
        {currentStep === 2 && (
          <div className="bg-zinc-900/40 border border-zinc-800/80 p-6 rounded-2xl backdrop-blur-md space-y-6 shadow-lg">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-sm uppercase tracking-wider text-zinc-300 font-semibold">
                  Step 2: Line Items
                </h3>
                <p className="text-xs text-zinc-500">
                  Define parts, materials, or services needed
                </p>
              </div>
              <button
                type="button"
                onClick={handleAddLineItem}
                className="px-3.5 py-2 text-xs font-semibold bg-zinc-950/80 border border-zinc-800 hover:bg-zinc-900 text-indigo-400 rounded-xl flex items-center gap-1 transition-all"
              >
                <Plus className="w-3.5 h-3.5" /> Add Row
              </button>
            </div>

            <div className="space-y-3">
              {lineItems.length > 0 ? (
                lineItems.map((li, index) => (
                  <div
                    key={li.id}
                    className="flex flex-col sm:flex-row gap-3 items-center bg-zinc-950/60 p-3 rounded-xl border border-zinc-800/50"
                  >
                    <div className="flex-1 w-full space-y-1">
                      <input
                        type="text"
                        placeholder="Item specification description..."
                        value={li.item}
                        onChange={(e) =>
                          handleUpdateLineItem(li.id, "item", e.target.value)
                        }
                        className="w-full bg-transparent text-sm text-zinc-200 border-none focus:outline-none placeholder-zinc-600"
                      />
                    </div>

                    <div className="flex items-center gap-2 shrink-0 w-full sm:w-auto justify-between sm:justify-start">
                      <div className="flex items-center gap-1 bg-zinc-900/50 border border-zinc-800 rounded-lg px-2 py-1">
                        <span className="text-[10px] text-zinc-500 font-semibold uppercase mr-1">
                          Qty:
                        </span>
                        <input
                          type="number"
                          value={li.qty}
                          onChange={(e) =>
                            handleUpdateLineItem(
                              li.id,
                              "qty",
                              parseInt(e.target.value) || 0,
                            )
                          }
                          className="w-12 bg-transparent text-xs text-zinc-200 border-none focus:outline-none text-center font-mono"
                        />
                      </div>

                      <select
                        value={li.unit}
                        onChange={(e) =>
                          handleUpdateLineItem(li.id, "unit", e.target.value)
                        }
                        className="bg-zinc-900/50 border border-zinc-800 rounded-lg px-2 py-1 text-xs text-zinc-300 focus:outline-none"
                      >
                        <option value="NOS">NOS</option>
                        <option value="KGS">KGS</option>
                        <option value="SETS">SETS</option>
                        <option value="HOURS">HOURS</option>
                      </select>

                      <button
                        type="button"
                        onClick={() => handleRemoveLineItem(li.id)}
                        className="p-1.5 hover:bg-zinc-900 rounded-lg text-zinc-500 hover:text-rose-400 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8 border border-dashed border-zinc-800 rounded-xl text-zinc-500 text-xs">
                  No line items configured. Click 'Add Row' to begin.
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-zinc-800/60 flex justify-between items-center">
              <button
                type="button"
                onClick={() => setCurrentStep(1)}
                className="px-4 py-2.5 text-xs font-semibold bg-zinc-950/60 border border-zinc-800 hover:bg-zinc-900 text-zinc-400 hover:text-zinc-200 rounded-xl transition-all flex items-center gap-1.5"
              >
                <ArrowLeft className="w-4 h-4" /> Back
              </button>
              <button
                type="button"
                onClick={handleNextToVendors}
                className="px-5 py-2.5 text-xs font-semibold bg-gradient-to-r from-indigo-600 to-violet-600 text-white rounded-xl shadow-md hover:from-indigo-500 hover:to-violet-500 transition-all flex items-center gap-1.5"
              >
                Assign Vendors &amp; Review <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* --- STEP 3: VENDORS ASSIGNMENT & REVIEW STATE --- */}
        {currentStep === 3 && (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            {/* Assignment Form (7 Columns) */}
            <div className="md:col-span-7 bg-zinc-900/40 border border-zinc-800/80 p-6 rounded-2xl backdrop-blur-md space-y-6 shadow-lg">
              <h3 className="text-sm uppercase tracking-wider text-zinc-300 font-semibold mb-2">
                Step 3: Assign Vendors &amp; Attachments
              </h3>

              {/* Vendor Selector Badges */}
              <div className="space-y-3">
                <label className="text-zinc-400 text-xs font-semibold uppercase tracking-wider block">
                  Invite Suppliers to Bid
                </label>
                <div className="flex flex-wrap gap-2">
                  {vendors.map((vendor) => {
                    const isSelected = assignedVendors.includes(vendor.id);
                    return (
                      <button
                        key={vendor.id}
                        type="button"
                        onClick={() =>
                          handleToggleVendor(vendor.id, vendor.company_name)
                        }
                        className={`px-3 py-2 rounded-xl text-xs font-semibold border transition-all ${
                          isSelected
                            ? "bg-indigo-500/10 border-indigo-500/30 text-indigo-400"
                            : "bg-zinc-950 border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:border-zinc-700"
                        }`}
                      >
                        {vendor.company_name}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Attachments Section */}
              <div className="space-y-3">
                <label className="text-zinc-400 text-xs font-semibold uppercase tracking-wider block">
                  Reference Documents
                </label>
                <div className="border border-dashed border-zinc-800 bg-zinc-950/20 hover:bg-zinc-950/40 rounded-xl p-5 flex flex-col items-center justify-center text-center cursor-pointer transition-colors group">
                  <HardDriveUpload className="w-6 h-6 text-zinc-500 group-hover:text-indigo-400 transition-colors mb-2" />
                  <p className="text-xs text-zinc-300 font-medium">
                    Drag &amp; drop files or specifications
                  </p>
                  <p className="text-[10px] text-zinc-500 mt-0.5">
                    or click to upload attachments
                  </p>
                </div>
              </div>

              {/* Actions Footer */}
              <div className="pt-4 border-t border-zinc-800/60 flex justify-between items-center">
                <button
                  type="button"
                  onClick={() => setCurrentStep(2)}
                  className="px-4 py-2.5 text-xs font-semibold bg-zinc-950/60 border border-zinc-800 hover:bg-zinc-900 text-zinc-400 hover:text-zinc-200 rounded-xl transition-all flex items-center gap-1.5"
                >
                  <ArrowLeft className="w-4 h-4" /> Back
                </button>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={handleSaveRFQ}
                    className="px-4 py-2.5 text-xs font-bold bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white rounded-xl shadow-md flex items-center gap-1.5 transition-all"
                  >
                    <Send className="w-3.5 h-3.5" /> Publish RFQ
                  </button>
                </div>
              </div>
            </div>

            {/* Review Summary (5 Columns) */}
            <div className="md:col-span-5 bg-zinc-900/40 border border-zinc-800 p-6 rounded-2xl backdrop-blur-md space-y-4 shadow-lg text-xs">
              <h3 className="text-xs uppercase tracking-wider text-zinc-300 font-bold mb-2">
                Review Summary
              </h3>

              <div className="space-y-4 divide-y divide-zinc-850">
                <div className="space-y-1">
                  <span className="text-zinc-500 uppercase font-semibold text-[10px]">
                    RFQ Title
                  </span>
                  <p className="font-bold text-zinc-100 text-sm leading-tight mt-0.5">
                    {title}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-3">
                  <div>
                    <span className="text-zinc-500 uppercase font-semibold text-[10px]">
                      Category
                    </span>
                    <p className="font-semibold text-zinc-300 mt-0.5">
                      {category}
                    </p>
                  </div>
                  <div>
                    <span className="text-zinc-500 uppercase font-semibold text-[10px]">
                      Deadline
                    </span>
                    <p className="font-semibold text-rose-400 font-mono mt-0.5">
                      {deadline}
                    </p>
                  </div>
                </div>

                <div className="space-y-1.5 pt-3">
                  <span className="text-zinc-500 uppercase font-semibold text-[10px]">
                    Line Items ({lineItems.length})
                  </span>
                  <div className="max-h-24 overflow-y-auto space-y-1.5 pr-1 font-medium text-zinc-300">
                    {lineItems.map((li) => (
                      <div
                        key={li.id}
                        className="flex justify-between items-center"
                      >
                        <span className="truncate max-w-[150px]">
                          {li.item || "Unspecified"}
                        </span>
                        <span className="font-mono text-[11px] text-indigo-400">
                          {li.qty} {li.unit}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5 pt-3">
                  <span className="text-zinc-500 uppercase font-semibold text-[10px]">
                    Assigned Suppliers ({assignedVendors.length})
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {assignedVendors.length > 0 ? (
                      assignedVendors.map((vendorId) => {
                        const v = vendors.find((x) => x.id === vendorId);
                        return (
                          <span
                            key={vendorId}
                            className="px-2 py-0.5 bg-zinc-950 border border-zinc-800 rounded-md text-[10px] text-zinc-400"
                          >
                            {v?.company_name ?? vendorId}
                          </span>
                        );
                      })
                    ) : (
                      <span className="text-zinc-500 italic">
                        No suppliers assigned
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
