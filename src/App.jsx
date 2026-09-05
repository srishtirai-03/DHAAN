import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AppProvider } from "./context/AppContext";
import AppLayout from "./components/Layout/AppLayout";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import FarmersList from "./pages/Farmers/FarmersList";
import FarmerDetails from "./pages/Farmers/FarmerDetails";
import InsuranceList from "./pages/Insurance/InsuranceList";
import InsuranceDetail from "./pages/Insurance/InsuranceDetail";
import DiscrepanciesAndAgents from "./pages/Discrepancies/DiscrepanciesAndAgents";
import TicketDetail from "./pages/Discrepancies/TicketDetail";
import ReportsAndVerification from "./pages/Verification/ReportsAndVerification";
import FieldVerification from "./pages/Verification/FieldVerification";
import VerificationResult from "./pages/Verification/VerificationResult";

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          {/* Public route */}
          <Route path="/admin/login" element={<Login />} />

          {/* Protected routes under /admin */}
          <Route path="/admin" element={<AppLayout />}>
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="farmers" element={<FarmersList />} />
            <Route path="farmers/:farmerId" element={<FarmerDetails />} />
            <Route path="insurance" element={<InsuranceList />} />
            <Route path="insurance/:policyId" element={<InsuranceDetail />} />
            <Route path="discrepancies" element={<DiscrepanciesAndAgents />} />
            <Route path="discrepancies/:ticketId" element={<TicketDetail />} />
            <Route path="verification" element={<ReportsAndVerification />} />
            <Route path="verification/:ticketId" element={<FieldVerification />} />
            <Route path="verification/:ticketId/result" element={<VerificationResult />} />
            <Route path="reports/:ticketId" element={<VerificationResult />} />
            {/* /admin → redirect to /admin/dashboard */}
            <Route index element={<Navigate to="/admin/dashboard" replace />} />
          </Route>

          {/* Fallback: anything else → /admin/login */}
          <Route path="*" element={<Navigate to="/admin/login" replace />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
