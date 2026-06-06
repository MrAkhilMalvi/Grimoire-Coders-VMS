import { useState } from "react";
import { Download, Printer, Mail, CheckCircle2, AlertTriangle, ArrowLeft } from "lucide-react";
import toast from "react-hot-toast";

export default function PurchaseOrderInvoiceScreen() {
  const [isPaid, setIsPaid] = useState(false);

  const billingData = {
    poNum: "PO-2024-3088",
    invoiceDate: "22 May 2026",
    poDate: "21 May 2026",
    dueDate: "21 June 2026",
    billTo: {
      name: "Your Organization Name",
      address: "123 Business Park, Ahmedabad",
      gstin: "24GSTIN1234F1Z0",
    },
    vendor: {
      name: "Infra Suppliers Pvt Ltd",
      address: "456, Industrial Estate, Surat",
      gstin: "24GSTIN9876A2Z2",
    },
    items: [
      { desc: "Ergonomic Chairs", qty: 20, price: 2800 },
      { desc: "Task Desks LTD Setup", qty: 10, price: 11200 },
    ],
  };

  // Calculations
  const subtotal = billingData.items.reduce((sum, item) => sum + item.qty * item.price, 0);
  const cgst = subtotal * 0.09; // 9% CGST
  const sgst = subtotal * 0.09; // 9% SGST
  const grandTotal = subtotal + cgst + sgst;

  const handleAction = (action: string) => {
    toast.success(`${action} processed successfully.`);
  };

  return (
    <div className="space-y-6">
      {/* Action Header */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Purchase Order &amp; Invoice</h1>
          <p className="text-zinc-400 text-xs mt-0.5">PO-2024-auto-generated after approval</p>
        </div>
        
        {/* Buttons */}
        <div className="flex flex-wrap gap-2">
          <button 
            onClick={() => handleAction("Download")}
            className="p-2.5 bg-zinc-950/60 hover:bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white rounded-xl transition-all flex items-center gap-1.5 text-xs font-semibold"
          >
            <Download className="w-3.5 h-3.5" /> Download PDF
          </button>
          <button 
            onClick={() => handleAction("Print")}
            className="p-2.5 bg-zinc-950/60 hover:bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white rounded-xl transition-all flex items-center gap-1.5 text-xs font-semibold"
          >
            <Printer className="w-3.5 h-3.5" /> Print Invoice
          </button>
          <button 
            onClick={() => handleAction("Email")}
            className="p-2.5 bg-zinc-950/60 hover:bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white rounded-xl transition-all flex items-center gap-1.5 text-xs font-semibold"
          >
            <Mail className="w-3.5 h-3.5" /> Email Invoice
          </button>
        </div>
      </div>

      {/* Bill To / Vendor Split Display */}
      <div className="bg-zinc-900/40 border border-zinc-800 p-6 rounded-2xl backdrop-blur-md space-y-6 shadow-lg">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Bill To */}
          <div className="space-y-2">
            <h4 className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">Bill To:</h4>
            <div className="text-sm space-y-1">
              <p className="font-bold text-zinc-100">{billingData.billTo.name}</p>
              <p className="text-zinc-400 text-xs">{billingData.billTo.address}</p>
              <p className="text-zinc-500 font-mono text-[11px] mt-1">GSTIN: {billingData.billTo.gstin}</p>
            </div>
          </div>

          {/* Vendor */}
          <div className="space-y-2">
            <h4 className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">Vendor:</h4>
            <div className="text-sm space-y-1">
              <p className="font-bold text-zinc-100">{billingData.vendor.name}</p>
              <p className="text-zinc-400 text-xs">{billingData.vendor.address}</p>
              <p className="text-zinc-500 font-mono text-[11px] mt-1">GSTIN: {billingData.vendor.gstin}</p>
            </div>
          </div>
        </div>

        {/* PO Dates Sub-Block */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-zinc-950/40 rounded-xl border border-zinc-850 text-xs">
          <div>
            <span className="text-zinc-500 uppercase tracking-wider block font-semibold text-[9px]">PO Number:</span>
            <span className="text-indigo-400 font-semibold font-mono mt-0.5 block">{billingData.poNum}</span>
          </div>
          <div>
            <span className="text-zinc-500 uppercase tracking-wider block font-semibold text-[9px]">Invoice Date:</span>
            <span className="text-zinc-300 mt-0.5 block">{billingData.invoiceDate}</span>
          </div>
          <div>
            <span className="text-zinc-500 uppercase tracking-wider block font-semibold text-[9px]">PO Date:</span>
            <span className="text-zinc-300 mt-0.5 block">{billingData.poDate}</span>
          </div>
          <div>
            <span className="text-zinc-500 uppercase tracking-wider block font-semibold text-[9px]">Due Date:</span>
            <span className="text-zinc-300 mt-0.5 block">{billingData.dueDate}</span>
          </div>
        </div>

        {/* Items Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-zinc-800 text-zinc-400 font-semibold uppercase tracking-wide">
                <th className="pb-3">Item Name</th>
                <th className="pb-3 text-center">Qty</th>
                <th className="pb-3 text-right">Unit Price (₹)</th>
                <th className="pb-3 text-right">Total (₹)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/50 text-zinc-300">
              {billingData.items.map((item, idx) => (
                <tr key={idx} className="hover:bg-zinc-900/10">
                  <td className="py-3 font-semibold text-zinc-200">{item.desc}</td>
                  <td className="py-3 text-center font-mono">{item.qty}</td>
                  <td className="py-3 text-right font-mono">{item.price.toLocaleString("en-IN")}</td>
                  <td className="py-3 text-right font-mono">{(item.qty * item.price).toLocaleString("en-IN")}</td>
                </tr>
              ))}
              {/* Financial calculations summary column block */}
              <tr className="border-t border-zinc-800">
                <td colSpan={2} />
                <td className="py-3 text-right text-zinc-500 font-semibold uppercase">Subtotal:</td>
                <td className="py-3 text-right font-mono text-zinc-300">₹{subtotal.toLocaleString("en-IN")}</td>
              </tr>
              <tr>
                <td colSpan={2} />
                <td className="py-2 text-right text-zinc-500 font-semibold uppercase">CGST (9%):</td>
                <td className="py-2 text-right font-mono text-zinc-300">₹{cgst.toLocaleString("en-IN")}</td>
              </tr>
              <tr>
                <td colSpan={2} />
                <td className="py-2 text-right text-zinc-500 font-semibold uppercase">SGST (9%):</td>
                <td className="py-2 text-right font-mono text-zinc-300">₹{sgst.toLocaleString("en-IN")}</td>
              </tr>
              <tr className="border-t border-zinc-700">
                <td colSpan={2} />
                <td className="py-3.5 text-right text-white font-bold uppercase tracking-wider text-xs">Grand Total:</td>
                <td className="py-3.5 text-right font-mono text-indigo-400 font-bold text-sm">₹{grandTotal.toLocaleString("en-IN")}</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Footer Payment Indicator and Actions */}
        <div className="pt-4 border-t border-zinc-800 flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-2">
            {isPaid ? (
              <span className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-xl">
                <CheckCircle2 className="w-3.5 h-3.5" /> Payment Completed
              </span>
            ) : (
              <span className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 bg-amber-500/10 text-amber-400 border border-amber-500/20 rounded-xl">
                <AlertTriangle className="w-3.5 h-3.5" /> Pending Payment
              </span>
            )}
          </div>

          {!isPaid && (
            <button
              onClick={() => {
                setIsPaid(true);
                toast.success("Invoice marked as paid!");
              }}
              className="px-5 py-2 text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl transition-all"
            >
              Mark as Paid
            </button>
          )}
        </div>
      </div>
    </div>
  );
}