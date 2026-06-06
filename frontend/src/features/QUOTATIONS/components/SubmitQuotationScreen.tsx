import { useEffect, useState } from "react";
import { Table, Trash2, CheckCircle, FileText, Lock } from "lucide-react";
import toast from "react-hot-toast";
import { Label } from "@/shared/components/ui/label";
import { getRFQDetails } from "@/features/RFQS/services/rfqService";
import { submitQuotation } from "../services/quotationService";
import { useAuth } from "@/features/AUTH/context/AuthContext";
import { getRFQList } from "@/features/RFQS/services/rfqService";

export default function SubmitQuotationScreen() {
  const [rfqs, setRfqs] = useState<any[]>([]);
  const [selectedRFQ, setSelectedRFQ] = useState<any>(null);
  const [items, setItems] = useState<any[]>([]);
  const { user } = useAuth();

  const [taxPercent, setTaxPercent] = useState(18);
  const [deliveryDays, setDeliveryDays] = useState(7);

  const [terms, setTerms] = useState(
    "Request Taxes: 20 days net. Delivery direct to site cargo docks.",
  );

  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchRFQs();
  }, []);

  const fetchRFQs = async () => {
    try {
      const response = await getRFQList();

      if (response?.success) {
        setRfqs(response.data || []);
      }
    } catch {
      toast.error("Failed to load RFQs");
    }
  };


const handleRFQChange = async (rfqId: string) => {
  try {
    const selected = rfqs.find(
      (item: any) => item.rfq_id === rfqId
    );

    if (!selected) return;

    const response = await getRFQDetails({
      rfq_id: rfqId,
    });

    if (response?.success) {
      const details =
        response.data.get_rfq_details;

      setSelectedRFQ({
        ...selected,
        ...details.rfq,
      });

      setItems(
        (details.items || []).map((item: any) => ({
          id: item.id,
          item_name: item.item_name,
          quantity: item.quantity,
          unit: item.unit,
          unit_price: 0,
        }))
      );
    }
  } catch (error: any) {
    console.error(error);
    toast.error("Failed to load RFQ details");
  }
};

  // Dynamic calculations
  const subtotal = items.reduce(
    (sum, item) => sum + item.quantity * item.unit_price,
    0,
  );
  const taxAmount = subtotal * (taxPercent / 100);
  const grandTotal = subtotal + taxAmount;

  const handleUpdateItem = (index: number, val: number) => {
    const updated = [...items];

    updated[index].unit_price = val;

    setItems(updated);
  };
  const handleSubmitQuote = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedRFQ) {
      toast.error("Please select an RFQ");
      return;
    }

    try {
      setIsSubmitting(true);

      const response = await submitQuotation({
        rfq_id: selectedRFQ.rfq_id,
        vendor_id: user.user_id,
        delivery_days: deliveryDays,
        notes: terms,
        items: items.map((item) => ({
          item_name: item.item_name,
          quantity: item.quantity,
          unit_price: item.unit_price,
        })),
      });

      if (!response?.success) {
        throw new Error(response?.message);
      }

      toast.success("Quotation submitted successfully");
    } catch (error: any) {
      toast.error(error?.message || "Failed to submit quotation");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">
          Submit Quotation
        </h1>
        <p className="text-zinc-400 text-sm mt-1">
          RFQ: {selectedRFQ?.rfq_number || "-"} - {selectedRFQ?.title || "-"}
          <span className="text-rose-400 font-medium">
            {selectedRFQ?.deadline_at
              ? new Date(selectedRFQ.deadline_at).toLocaleDateString()
              : "-"}
          </span>
        </p>
      </div>

      <div className="space-y-2">
        <Label>Select RFQ</Label>

        <select
          value={selectedRFQ?.rfq_id || ""}
          onChange={(e) => handleRFQChange(e.target.value)}
          className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-3 text-white"
        >
          <option value="">Select RFQ</option>

          {rfqs.map((rfq) => (
            <option key={rfq.rfq_id} value={rfq.rfq_id}>
              {rfq.rfq_number} - {rfq.title}
            </option>
          ))}
        </select>
      </div>

      <form
        onSubmit={handleSubmitQuote}
        className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
      >
        {/* Left Form: Editable Pricing Table (7 Columns) */}
        <div className="lg:col-span-8 bg-zinc-900/40 border border-zinc-800 p-6 rounded-2xl backdrop-blur-md space-y-6 shadow-lg">
          <h3 className="text-xs uppercase tracking-wider text-zinc-300 font-bold mb-2">
            Configure Pricing Matrix
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-zinc-800 text-zinc-400 font-semibold uppercase tracking-wider">
                  <th className="pb-3">Item Name</th>
                  <th className="pb-3 text-center">Qty</th>
                  <th className="pb-3 text-center">Unit Price (₹)</th>
                  <th className="pb-3 text-right">Total (₹)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-850 text-zinc-300">
                {items.map((item, idx) => (
                  <tr key={idx} className="hover:bg-zinc-900/10">
                    <td className="py-3.5 font-bold text-zinc-100">
                      {item.item_name}
                    </td>
                    <td className="py-3.5 text-center font-mono">
                      {item.quantity}
                    </td>
                    <td className="py-3.5">
                      {/* Live input recalculation */}
                      <input
                        type="number"
                        value={item.unit_price}
                        onChange={(e) =>
handleUpdateItem(
  idx,
  parseFloat(e.target.value) || 0
)
                        }
                        className="w-24 bg-zinc-950 border border-zinc-800 focus:border-indigo-500 rounded-lg px-2 py-1 text-center text-xs text-white focus:outline-none"
                      />
                    </td>
                    <td className="py-3.5 text-right font-mono font-bold">
                      {(item.quantity * item.unit_price).toLocaleString(
                        "en-IN",
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Terms text-area input */}
          <div className="space-y-2">
            <Label
              htmlFor="terms"
              className="text-zinc-400 text-xs font-semibold uppercase tracking-wider"
            >
              Terms &amp; Conditions
            </Label>
            <textarea
              id="terms"
              rows={3}
              value={terms}
              onChange={(e) => setTerms(e.target.value)}
              className="w-full bg-zinc-950/60 border border-zinc-800 focus:border-indigo-500 rounded-xl px-4 py-3 text-zinc-200 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 text-sm resize-none"
            />
          </div>
        </div>

        {/* Right Form: Totals Summary & Submit (4 Columns) */}
        <div className="lg:col-span-4 bg-zinc-900/40 border border-zinc-800 p-6 rounded-2xl backdrop-blur-md space-y-6 shadow-lg">
          <h3 className="text-xs uppercase tracking-wider text-zinc-300 font-bold">
            Financial Summary
          </h3>

          <div className="space-y-3.5 text-xs">
            <div className="flex justify-between">
              <span className="text-zinc-500 uppercase font-semibold">
                Subtotal:
              </span>
              <span className="text-zinc-300 font-mono font-bold">
                ₹{subtotal.toLocaleString("en-IN")}
              </span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-zinc-500 uppercase font-semibold">
                Tax Bracket %:
              </span>
              <input
                type="number"
                value={taxPercent}
                onChange={(e) => setTaxPercent(parseInt(e.target.value) || 0)}
                className="w-14 bg-zinc-950 border border-zinc-800 rounded-lg px-2 py-1 text-center font-mono focus:outline-none focus:border-indigo-500 text-xs"
              />
            </div>

            <div className="flex justify-between items-center">
              <span className="text-zinc-500 uppercase font-semibold">
                Delivery Days:
              </span>

              <input
                type="number"
                value={deliveryDays}
                onChange={(e) => setDeliveryDays(Number(e.target.value))}
                className="w-16 bg-zinc-950 border border-zinc-800 rounded-lg px-2 py-1 text-center"
              />
            </div>

            <div className="flex justify-between">
              <span className="text-zinc-500 uppercase font-semibold">
                Taxes:
              </span>
              <span className="text-zinc-300 font-mono font-bold">
                ₹{taxAmount.toLocaleString("en-IN")}
              </span>
            </div>

            <div className="border-t border-zinc-800 pt-3 flex justify-between items-center">
              <span className="text-white uppercase font-bold text-[10px] tracking-wider">
                Grand Total:
              </span>
              <span className="text-indigo-400 font-extrabold font-mono text-base">
                ₹{grandTotal.toLocaleString("en-IN")}
              </span>
            </div>
          </div>

          <div className="space-y-2 pt-4 border-t border-zinc-800">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 px-4 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white text-xs font-bold rounded-xl transition-all shadow-md shadow-indigo-500/15"
            >
              {isSubmitting ? "Submitting Quotation..." : "Submit Quotation"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
