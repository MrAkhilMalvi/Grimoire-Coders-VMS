import { useState } from "react";
import { Check, Clock, User, ShieldAlert, CheckCircle, ArrowRight } from "lucide-react";
import toast from "react-hot-toast";

export default function ApprovalWorkflowScreen() {
  const [remarks, setRemarks] = useState("");
  const [isApproved, setIsApproved] = useState(false);

  const approvalMeta = {
    rfq: "office furniture Q2",
    vendor: "Infra Supplies Pvt Ltd",
    amount: "₹1,85,400",
  };

  const currentStep = 3; // 1: Submitted, 2: L1 Review, 3: L2 Approval, 4: Generate PO

  const approvalLogs = [
    { name: "Rahul Mehta (Procurement Head)", status: "Approved", date: "22 May 2026, 10:32 AM", comment: "Prices match SLA margins. Standard delivery approved." },
    { name: "Priya Shah (Finance Manager)", status: "Auditing", date: "22 May 2026, 11:15 AM", comment: "Awaiting final sign-off conditions." },
  ];

  const handleAction = (status: "Approve" | "Reject") => {
    if (status === "Approve") {
      setIsApproved(true);
      toast.success("Procurement approved! Auto-generating Purchase Order.");
    } else {
      toast.error("Procurement draft rejected.");
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">Approval Workflow</h1>
        <p className="text-zinc-400 text-sm mt-1">RFQ: {approvalMeta.rfq} — Vendor: <span className="text-indigo-400 font-semibold">{approvalMeta.vendor}</span></p>
      </div>

      {/* Workflow Tracker Timeline Step Progress */}
      <div className="bg-zinc-900/40 border border-zinc-800 p-5 rounded-2xl backdrop-blur-md max-w-3xl mx-auto shadow-md">
        <div className="flex items-center justify-between relative">
          <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-0.5 bg-zinc-850 z-0 mx-6" />
          {[1, 2, 3, 4].map((step) => (
            <div key={step} className="flex flex-col items-center z-10">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                currentStep >= step 
                  ? "bg-gradient-to-r from-indigo-500 to-violet-500 text-white" 
                  : "bg-zinc-950 border border-zinc-800 text-zinc-500"
              }`}>
                {currentStep > step ? <Check className="w-4 h-4" /> : step}
              </div>
              <span className="text-[9px] uppercase font-bold text-zinc-500 mt-2 tracking-wider">
                {step === 1 ? "Submitted" : step === 2 ? "L1 Review" : step === 3 ? "L2 Approval" : "Generate PO"}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Splits layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Side: Approval Logs Feed (7 Columns) */}
        <div className="lg:col-span-7 bg-zinc-900/40 border border-zinc-800 p-6 rounded-2xl backdrop-blur-md space-y-6 shadow-lg">
          <h3 className="text-xs uppercase tracking-wider text-zinc-300 font-bold mb-2">Workflow Activity Trail</h3>

          <div className="space-y-5">
            {approvalLogs.map((log, idx) => (
              <div key={idx} className="flex gap-4 items-start bg-zinc-950/40 p-4 rounded-xl border border-zinc-850">
                <div className={`p-2 rounded-lg border shrink-0 ${
                  log.status === "Approved" ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/25" : "bg-amber-500/10 text-amber-400 border-amber-500/25"
                }`}>
                  {log.status === "Approved" ? <CheckCircle className="w-4 h-4" /> : <Clock className="w-4 h-4" />}
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between items-center flex-wrap gap-2">
                    <span className="text-xs font-bold text-zinc-100">{log.name}</span>
                    <span className="text-[10px] font-mono text-zinc-500">{log.date}</span>
                  </div>
                  <p className="text-[11px] text-zinc-400 italic">"{log.comment}"</p>
                </div>
              </div>
            ))}
          </div>

          {/* Action Condition Comments Textarea */}
          {!isApproved && (
            <div className="space-y-2 pt-4 border-t border-zinc-850">
              <label htmlFor="remarks" className="text-zinc-400 text-xs font-bold uppercase tracking-wider block">Approval Remarks</label>
              <textarea
                id="remarks"
                rows={3}
                placeholder="Add your remarks, conditions, or internal references..."
                value={remarks}
                onChange={(e) => setRemarks(e.target.value)}
                className="w-full bg-zinc-950/60 border border-zinc-800 focus:border-indigo-500 rounded-xl px-4 py-3 text-zinc-200 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 text-xs resize-none"
              />
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => handleAction("Approve")}
                  className="px-5 py-2.5 text-xs font-semibold bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white rounded-xl shadow-md transition-all flex items-center gap-1.5"
                >
                  Approve Procurement
                </button>
                <button
                  type="button"
                  onClick={() => handleAction("Reject")}
                  className="px-5 py-2.5 text-xs font-semibold bg-zinc-950/60 hover:bg-zinc-900 border border-zinc-800 text-rose-400 hover:text-rose-300 rounded-xl transition-all"
                >
                  Reject Draft
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right Side: Quotation Summary (5 Columns) */}
        <div className="lg:col-span-5 bg-zinc-900/40 border border-zinc-800 p-6 rounded-2xl backdrop-blur-md space-y-6 shadow-lg">
          <h3 className="text-xs uppercase tracking-wider text-zinc-300 font-bold">Quotations Summary</h3>

          <div className="space-y-4 text-xs">
            <div className="flex justify-between py-2 border-b border-zinc-850/60">
              <span className="text-zinc-500 font-semibold uppercase">Vendor:</span>
              <span className="text-zinc-200 font-semibold">{approvalMeta.vendor}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-zinc-850/60">
              <span className="text-zinc-500 font-semibold uppercase">Grand Total:</span>
              <span className="text-indigo-400 font-extrabold font-mono text-sm">{approvalMeta.amount}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-zinc-850/60">
              <span className="text-zinc-500 font-semibold uppercase">Delivery Days:</span>
              <span className="text-zinc-300 font-mono">10 Days</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-zinc-500 font-semibold uppercase">Vendor Rating:</span>
              <span className="text-zinc-300 font-bold">4.8 / 5</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}