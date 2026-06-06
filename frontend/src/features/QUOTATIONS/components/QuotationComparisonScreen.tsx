import { useState } from "react";
import { CheckCircle2, ChevronRight, Handshake, Star } from "lucide-react";
import toast from "react-hot-toast";

export default function QuotationComparisonScreen() {
  const [selectedVendor, setSelectedVendor] = useState<string | null>(null);

  const rfqMeta = {
    title: "office furniture procurement q2",
    quotesCount: 3,
  };

  const comparisonData = {
    criteria: [
      { key: "total", label: "Grand Total" },
      { key: "gst", label: "GST %" },
      { key: "delivery", label: "Delivery (Days)" },
      { key: "rating", label: "Vendor Rating" },
      { key: "payment", label: "Payment Terms" },
    ],
    vendors: [
      {
        id: "infra",
        name: "Infra Supplying",
        badge: "Lowest Price",
        isLowest: true,
        total: "₹1,85,400",
        gst: "18%",
        delivery: "10 Days",
        rating: "4.8/5",
        payment: "20 Days",
      },
      {
        id: "techcore",
        name: "TechCore LTD",
        isLowest: false,
        total: "₹2,02,100",
        gst: "18%",
        delivery: "14 Days",
        rating: "4.2/5",
        payment: "30 Days",
      },
      {
        id: "ditex",
        name: "DiTex Wood Co.",
        isLowest: false,
        total: "₹2,14,800",
        gst: "18%",
        delivery: "7 Days",
        rating: "3.9/5",
        payment: "15 Days",
      },
    ],
  };

  const handleSelectAndApprove = (vendorName: string) => {
    setSelectedVendor(vendorName);
    toast.success(`Approved quotation from ${vendorName}! Initiating workflow.`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">Quotation Comparison</h1>
        <p className="text-zinc-400 text-sm mt-1">RFQ: <span className="text-zinc-200 font-semibold">{rfqMeta.title}</span> — {rfqMeta.quotesCount} quotations received</p>
      </div>

      {/* Comparison Grid Matrix Container */}
      <div className="bg-zinc-900/40 border border-zinc-800 p-6 rounded-2xl backdrop-blur-md shadow-lg space-y-4">
        <div className="overflow-x-auto">
          <table className="w-full text-center border-collapse">
            <thead>
              <tr className="text-xs uppercase text-zinc-500 tracking-wider">
                <th className="pb-4 text-left font-semibold">Criteria</th>
                {comparisonData.vendors.map((vendor) => (
                  <th key={vendor.id} className="pb-4 px-4 font-semibold">
                    <div className="flex flex-col items-center gap-1">
                      {vendor.badge && (
                        <span className="text-[9px] px-2 py-0.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full uppercase tracking-wider font-bold">
                          {vendor.badge}
                        </span>
                      )}
                      <span className={`text-sm font-bold ${vendor.isLowest ? "text-emerald-400" : "text-zinc-200"}`}>
                        {vendor.name}
                      </span>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-850 text-xs">
              {comparisonData.criteria.map((criterion) => (
                <tr key={criterion.key} className="hover:bg-zinc-900/10">
                  {/* Left Label */}
                  <td className="py-4 text-left font-bold text-zinc-400 uppercase tracking-wide">
                    {criterion.label}
                  </td>
                  {/* Vendor Cell mapping */}
                  {comparisonData.vendors.map((vendor) => {
                    const val = vendor[criterion.key as keyof typeof vendor];
                    const isLowestAndMetric = vendor.isLowest && criterion.key === "total";
                    return (
                      <td
                        key={vendor.id}
                        className={`py-4 px-4 font-semibold font-mono ${
                          isLowestAndMetric ? "text-emerald-400 text-sm" : "text-zinc-300"
                        } ${vendor.isLowest ? "bg-emerald-500/[0.02]" : ""}`}
                      >
                        {criterion.key === "rating" ? (
                          <span className="flex items-center justify-center gap-1">
                            <Star className="w-3 h-3 text-amber-500 fill-amber-500" /> {val}
                          </span>
                        ) : (
                          val
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}

              {/* Approval Footer buttons matching columns */}
              <tr>
                <td className="py-5" />
                {comparisonData.vendors.map((vendor) => (
                  <td key={vendor.id} className={`py-5 px-4 ${vendor.isLowest ? "bg-emerald-500/[0.02]" : ""}`}>
                    <button
                      onClick={() => handleSelectAndApprove(vendor.name)}
                      className={`px-4 py-2 text-[10px] uppercase font-bold tracking-wider rounded-xl transition-all ${
                        vendor.isLowest
                          ? "bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white shadow-md shadow-emerald-500/10"
                          : "bg-zinc-950 hover:bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-zinc-200"
                      }`}
                    >
                      {vendor.isLowest ? "Select & Approve" : "Select"}
                    </button>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>

        {/* Informative Sub-Indicator Banner */}
        <p className="text-[10px] text-zinc-500 text-center italic mt-4">
          * Green highlight designates the lowest quote received, selecting which triggers the multi-tier approval workflow automatically.
        </p>
      </div>
    </div>
  );
}