import { useEffect, useState } from "react";
import {
  Check,
  Clock,
  User,
  ShieldAlert,
  CheckCircle,
  ArrowRight,
} from "lucide-react";
import toast from "react-hot-toast";
import {
  approveQuotation,
  getApprovalHistory,
  rejectQuotation,
} from "../services/approvalsService";
import { useAuth } from "@/features/AUTH/context/AuthContext";
import { useParams } from "react-router-dom";

export default function ApprovalWorkflowScreen() {
  const [remarks, setRemarks] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [approvalLogs, setApprovalLogs] = useState<any[]>([]);
  const { quotationId } = useParams<{ quotationId: string }>();
  const { user } = useAuth();

  useEffect(() => {
    if (!quotationId) return;

    fetchApprovalHistory();
  }, [quotationId]);

  const latestLog = approvalLogs?.[0];

  const currentStep = latestLog?.status === "APPROVED" ? 4 : 3;

  const fetchApprovalHistory = async () => {
    try {
      const response = await getApprovalHistory({
        quotation_id: quotationId,
      });

      if (response?.success) {
        setApprovalLogs(response.data || []);
      }
    } catch (error) {
      toast.error("Failed to load approval history");
    }
  };

  useEffect(() => {
    if (!quotationId) return;

    fetchApprovalHistory();
  }, [quotationId]);

  const handleApprove = async () => {
    try {
      setIsLoading(true);

      const response = await approveQuotation({
        quotation_id: quotationId,
        approver_id: user.user_id,
        remarks,
      });

      if (!response?.success) {
        throw new Error(response?.message);
      }

      toast.success("Quotation Approved");

      fetchApprovalHistory();
    } catch (error: any) {
      toast.error(error?.message || "Approval Failed");
    } finally {
      setIsLoading(false);
    }
  };

  const handleReject = async () => {
    try {
      setIsLoading(true);

      const response = await rejectQuotation({
        quotation_id: quotationId,
        approver_id: user.user_id,
        remarks,
      });

      if (!response?.success) {
        throw new Error(response?.message);
      }

      toast.success("Quotation Rejected");

      fetchApprovalHistory();
    } catch (error: any) {
      toast.error(error?.message || "Rejection Failed");
    } finally {
      setIsLoading(false);
    }
  };

  const handleAction = async (status: "Approve" | "Reject") => {
    if (status === "Approve") {
      await handleApprove();
    } else {
      await handleReject();
    }
  };
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">
          Approval Workflow
        </h1>
        <p className="text-zinc-400 text-sm mt-1">
          Quotation ID: {quotationId}
        </p>
      </div>

      {/* Workflow Tracker Timeline Step Progress */}
      <div className="bg-zinc-900/40 border border-zinc-800 p-5 rounded-2xl backdrop-blur-md max-w-3xl mx-auto shadow-md">
        <div className="flex items-center justify-between relative">
          <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-0.5 bg-zinc-850 z-0 mx-6" />
          {[1, 2, 3, 4].map((step) => (
            <div key={step} className="flex flex-col items-center z-10">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                  currentStep >= step
                    ? "bg-gradient-to-r from-indigo-500 to-violet-500 text-white"
                    : "bg-zinc-950 border border-zinc-800 text-zinc-500"
                }`}
              >
                {currentStep > step ? <Check className="w-4 h-4" /> : step}
              </div>
              <span className="text-[9px] uppercase font-bold text-zinc-500 mt-2 tracking-wider">
                {step === 1
                  ? "Submitted"
                  : step === 2
                    ? "L1 Review"
                    : step === 3
                      ? "L2 Approval"
                      : "Generate PO"}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Splits layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Side: Approval Logs Feed (7 Columns) */}
        <div className="lg:col-span-7 bg-zinc-900/40 border border-zinc-800 p-6 rounded-2xl backdrop-blur-md space-y-6 shadow-lg">
          <h3 className="text-xs uppercase tracking-wider text-zinc-300 font-bold mb-2">
            Workflow Activity Trail
          </h3>

          <div className="space-y-5">
            {approvalLogs.map((log, idx) => (
              <div
                key={idx}
                className="flex gap-4 items-start bg-zinc-950/40 p-4 rounded-xl border border-zinc-850"
              >
                <div
                  className={`p-2 rounded-lg border shrink-0 ${
                    log.status === "APPROVED"
                      ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/25"
                      : "bg-amber-500/10 text-amber-400 border-amber-500/25"
                  }`}
                >
                  {log.status === "APPROVED" ? (
                    <CheckCircle className="w-4 h-4" />
                  ) : (
                    <Clock className="w-4 h-4" />
                  )}
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between items-center flex-wrap gap-2">
                    <span className="text-xs font-bold text-zinc-100">
                      {log.approver_name}
                    </span>
                    <span className="text-[10px] font-mono text-zinc-500">
                      {new Date(log.created_at).toLocaleString()}
                    </span>
                  </div>
                  <p className="text-[11px] text-zinc-400 italic">
                    "{log.remarks}"
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Action Condition Comments Textarea */}
          {latestLog?.status !== "APPROVED" && (
            <div className="space-y-2 pt-4 border-t border-zinc-850">
              <label
                htmlFor="remarks"
                className="text-zinc-400 text-xs font-bold uppercase tracking-wider block"
              >
                Approval Remarks
              </label>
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
                  disabled={isLoading}
                  onClick={() => handleAction("Approve")}
                  className="px-5 py-2.5 text-xs font-semibold bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white rounded-xl shadow-md transition-all flex items-center gap-1.5 disabled:opacity-50"
                >
                  {isLoading ? "Approving..." : "Approve Procurement"}
                </button>
                <button
                  type="button"
                  disabled={isLoading}
                  onClick={() => handleAction("Reject")}
                  className="px-5 py-2.5 text-xs font-semibold bg-zinc-950/60 hover:bg-zinc-900 border border-zinc-800 text-rose-400 hover:text-rose-300 rounded-xl transition-all disabled:opacity-50"
                >
                  {isLoading ? "Rejecting..." : "Reject Draft"}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right Side: Quotation Summary (5 Columns) */}
        <div className="lg:col-span-5 bg-zinc-900/40 border border-zinc-800 p-6 rounded-2xl backdrop-blur-md space-y-6 shadow-lg">
          <h3 className="text-xs uppercase tracking-wider text-zinc-300 font-bold">
            Quotations Summary
          </h3>

          <div className="space-y-4 text-xs">
            <div className="flex justify-between py-2 border-b border-zinc-850/60">
              <span className="text-zinc-500 font-semibold uppercase">
                Quotation ID:
              </span>

              <span className="text-zinc-200 font-mono">{quotationId}</span>
            </div>

            <div className="flex justify-between py-2 border-b border-zinc-850/60">
              <span className="text-zinc-500 font-semibold uppercase">
                Total Actions:
              </span>

              <span className="text-zinc-200">{approvalLogs.length}</span>
            </div>

            <div className="flex justify-between py-2">
              <span className="text-zinc-500 font-semibold uppercase">
                Current Status:
              </span>

              <span className="text-indigo-400 font-bold">
                {latestLog?.status || "PENDING"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
