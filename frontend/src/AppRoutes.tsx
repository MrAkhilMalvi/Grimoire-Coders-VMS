import { Routes, Route, Navigate, useNavigate } from "react-router-dom";

// Layout wrapper
import Layout from "./pages/Layout";

// 🔹 1. Auth Features
import Login from "./features/AUTH/components/Login";
import Signup from "./features/AUTH/components/Signup";
import ForgotPassword from "./features/AUTH/components/ForgotPassword";

// 🔹 2. Dashboard Feature (Screen 3)
import DashboardScreen from "./features/DASHBOARD/components/Dashboard";

// 🔹 3. Vendor Management Feature (Screen 4)
import VendorsScreen from "./features/VENDORS/components/VendorsPage";

// 🔹 4. RFQ Creation Feature (Screen 5)
import CreateRFQScreen from "./features/RFQS/components/CreateRFQ";

// 🔹 5. Quotation Features (Screen 6 & 7)
import SubmitQuotationScreen from "./features/QUOTATIONS/components/SubmitQuotationScreen";
import QuotationComparisonScreen from "./features/QUOTATIONS/components/QuotationComparisonScreen";

// 🔹 6. Approvals Feature (Screen 8)
import ApprovalWorkflowScreen from "./features/APPROVALS/components/ApprovalWorkflowScreen";

// 🔹 7. Purchase Order & Invoice Feature (Screen 9)
import PurchaseOrderInvoiceScreen from "./features/INVOICES/components/PurchaseOrderInvoiceScreen";

// 🔹 8. Activity Logs & Timeline Feature (Screen 10)
import ActivityLogsScreen from "./features/ACTIVITY/components/ActivityScreen";

// 🔹 9. Reports & Analytics Feature (Screen 11)
import ReportsScreen from "./features/REPORTS/components/ReportsScreen";

// Auth Guards
import { RedirectIfAuth, RequireAuth } from "./providers/authGuard";

function AppRoutes() {
  const navigate = useNavigate();
  return (
    <Routes>
      {/* 1. Public / Auth Routes */}
      <Route element={<RedirectIfAuth />}>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
      </Route>

      {/* 2. Protected Admin / Procurement Routes */}
      {/* Uncomment the Auth Guard when ready for production */}
      <Route element={<RequireAuth />}>
        <Route element={<Layout />}>
          {/* Dashboard (Screen 3) */}
          <Route path="/" element={<DashboardScreen onNavigate={(tab) => navigate(tab)} />} />

          {/* Vendors Management (Screen 4) */}
          <Route path="/vendors" element={<VendorsScreen />} />

          {/* RFQ Creation & Scope (Screen 5) */}
          <Route path="/rfqs" element={<CreateRFQScreen />} />

          {/* Quotations: Submit Form (Screen 6) */}
          <Route path="/quotations" element={<SubmitQuotationScreen />} />
          
          {/* Quotations: Comparison Matrix (Screen 7) */}
          <Route path="/quotations/compare" element={<QuotationComparisonScreen />} />

          {/* Approvals & Pipeline Workflow (Screen 8) */}
          <Route path="/approvals" element={<ApprovalWorkflowScreen />} />

          {/* Purchase Orders & Invoice Management (Screen 9) */}
          <Route path="/purchase-orders" element={<PurchaseOrderInvoiceScreen />} />
          <Route path="/invoices" element={<PurchaseOrderInvoiceScreen />} />

          {/* Activity Logs & Audit Timeline (Screen 10) */}
          <Route path="/activity" element={<ActivityLogsScreen />} />

          {/* Reports & Analytics Dashboard (Screen 11) */}
          <Route path="/reports" element={<ReportsScreen />} />
        </Route>
      </Route>

      {/* 3. Fallback Route */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default AppRoutes;