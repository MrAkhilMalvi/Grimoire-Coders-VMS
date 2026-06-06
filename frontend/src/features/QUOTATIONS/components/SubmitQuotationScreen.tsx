import { useState } from "react";
import { Table, Trash2, CheckCircle, FileText, Lock } from "lucide-react";
import toast from "react-hot-toast";
import { Label } from "@/shared/components/ui/label";

export default function SubmitQuotationScreen() {
  const [items, setItems] = useState([
    { name: "Ergonomic Chairs", qty: 20, price: 2800, delivery: 7 },
    { name: "Task Desks LTD Setup", qty: 10, price: 11200, delivery: 14 },
  ]);

  const [taxPercent, setTaxPercent] = useState(18);
  const [terms, setTerms] = useState("Request Taxes: 20 days net. Delivery direct to site cargo docks.");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Dynamic calculations
  const subtotal = items.reduce((sum, item) => sum + item.qty * item.price, 0);
  const taxAmount = subtotal * (taxPercent / 100);
  const grandTotal = subtotal + taxAmount;

  const handleUpdateItem = (index: number, key: "price" | "delivery", val: number) => {
    const updated = [...items];
    updated[index][key] = val;
    setItems(updated);
  };

  const handleSubmitQuote = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      toast.success("Quotation submitted successfully to procurement officer!");
      setIsLoading(false);
    }, 1200);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">Submit Quotation</h1>
        <p className="text-zinc-400 text-sm mt-1">RFQ: office furniture procurement q2 — Deadline: <span className="text-rose-400 font-medium">15 June 2026</span></p>
      </div>

      <form onSubmit={handleSubmitQuote} className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Form: Editable Pricing Table (7 Columns) */}
        <div className="lg:col-span-8 bg-zinc-900/40 border border-zinc-800 p-6 rounded-2xl backdrop-blur-md space-y-6 shadow-lg">
          <h3 className="text-xs uppercase tracking-wider text-zinc-300 font-bold mb-2">Configure Pricing Matrix</h3>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-zinc-800 text-zinc-400 font-semibold uppercase tracking-wider">
                  <th className="pb-3">Item Name</th>
                  <th className="pb-3 text-center">Qty</th>
                  <th className="pb-3 text-center">Unit Price (₹)</th>
                  <th className="pb-3 text-center">Delivery (Days)</th>
                  <th className="pb-3 text-right">Total (₹)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-850 text-zinc-300">
                {items.map((item, idx) => (
                  <tr key={idx} className="hover:bg-zinc-900/10">
                    <td className="py-3.5 font-bold text-zinc-100">{item.name}</td>
                    <td className="py-3.5 text-center font-mono">{item.qty}</td>
                    <td className="py-3.5">
                      {/* Live input recalculation */}
                      <input
                        type="number"
                        value={item.price}
                        onChange={(e) => handleUpdateItem(idx, "price", parseFloat(e.target.value) || 0)}
                        className="w-24 bg-zinc-950 border border-zinc-800 focus:border-indigo-500 rounded-lg px-2 py-1 text-center text-xs text-white focus:outline-none"
                      />
                    </td>
                    <td className="py-3.5">
                      <input
                        type="number"
                        value={item.delivery}
                        onChange={(e) => handleUpdateItem(idx, "delivery", parseInt(e.target.value) || 0)}
                        className="w-16 bg-zinc-950 border border-zinc-800 focus:border-indigo-500 rounded-lg px-2 py-1 text-center text-xs text-white focus:outline-none"
                      />
                    </td>
                    <td className="py-3.5 text-right font-mono font-bold">{(item.qty * item.price).toLocaleString("en-IN")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Terms text-area input */}
          <div className="space-y-2">
            <Label htmlFor="terms" className="text-zinc-400 text-xs font-semibold uppercase tracking-wider">Terms &amp; Conditions</Label>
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
          <h3 className="text-xs uppercase tracking-wider text-zinc-300 font-bold">Financial Summary</h3>

          <div className="space-y-3.5 text-xs">
            <div className="flex justify-between">
              <span className="text-zinc-500 uppercase font-semibold">Subtotal:</span>
              <span className="text-zinc-300 font-mono font-bold">₹{subtotal.toLocaleString("en-IN")}</span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-zinc-500 uppercase font-semibold">Tax Bracket %:</span>
              <input
                type="number"
                value={taxPercent}
                onChange={(e) => setTaxPercent(parseInt(e.target.value) || 0)}
                className="w-14 bg-zinc-950 border border-zinc-800 rounded-lg px-2 py-1 text-center font-mono focus:outline-none focus:border-indigo-500 text-xs"
              />
            </div>

            <div className="flex justify-between">
              <span className="text-zinc-500 uppercase font-semibold">Taxes:</span>
              <span className="text-zinc-300 font-mono font-bold">₹{taxAmount.toLocaleString("en-IN")}</span>
            </div>

            <div className="border-t border-zinc-800 pt-3 flex justify-between items-center">
              <span className="text-white uppercase font-bold text-[10px] tracking-wider">Grand Total:</span>
              <span className="text-indigo-400 font-extrabold font-mono text-base">₹{grandTotal.toLocaleString("en-IN")}</span>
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
            <button
              type="button"
              className="w-full py-3 px-4 bg-zinc-950/60 hover:bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-zinc-200 text-xs font-bold rounded-xl transition-all"
            >
              Save Draft
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}