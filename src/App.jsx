import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { AppProvider } from "./context/AppContext";
import { LanguageProvider } from "./i18n/LanguageContext";
import ProtectedRoute from "./routes/ProtectedRoute";

// Pages
import Home from "./pages/Home";
import LoginPage from "./pages/Login";
import NotFound from "./pages/NotFound";

// Admin layout & pages (Insurance Company)
import AppLayout from "./components/Layout/AppLayout";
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

// Government layout & pages
import GovLayout from "./components/Layout/GovLayout";
import GovDashboard from "./pages/government/GovDashboard";
import PolicyOversight from "./pages/government/PolicyOversight";
import GrievancePortal from "./pages/government/GrievancePortal";
import CropIntelligence from "./pages/government/CropIntelligence";
import BudgetTracking from "./pages/government/BudgetTracking";

// Farmer layout & pages (User Portal)
import FarmerLayout from "./components/Layout/FarmerLayout";
import FarmerDashboard from "./pages/farmer/FarmerDashboard";
import MyInsurance from "./pages/farmer/MyInsurance";
import CropTimeline from "./pages/farmer/CropTimeline";
import MyCrops from "./pages/farmer/MyCrops";
import FarmerProfile from "./pages/farmer/FarmerProfile";
import Community from "./pages/farmer/Community";
import CropArchive from "./pages/farmer/CropArchive";

export default function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <AppProvider>
          <BrowserRouter>
            <Routes>
              {/* ── Public routes ────────────────────────────── */}
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<LoginPage />} />

              {/* ── Protected: Insurance Admin portal ──────── */}
              <Route
                path="/admin"
                element={
                  <ProtectedRoute allowedRoles={["insurance"]}>
                    <AppLayout />
                  </ProtectedRoute>
                }
              >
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
                <Route index element={<Navigate to="/admin/dashboard" replace />} />
              </Route>

              {/* ── Protected: Government portal ────────────── */}
              <Route
                path="/govt"
                element={
                  <ProtectedRoute allowedRoles={["government"]}>
                    <GovLayout />
                  </ProtectedRoute>
                }
              >
                <Route path="dashboard" element={<GovDashboard />} />
                <Route path="policy" element={<PolicyOversight />} />
                <Route path="grievances" element={<GrievancePortal />} />
                <Route path="crop-intel" element={<CropIntelligence />} />
                <Route path="budget" element={<BudgetTracking />} />
                <Route index element={<Navigate to="/govt/dashboard" replace />} />
              </Route>

              {/* ── Protected: User portal (farmer) ─────────── */}
              <Route
                path="/farmer"
                element={
                  <ProtectedRoute allowedRoles={["owner", "renter", "worker"]}>
                    <FarmerLayout />
                  </ProtectedRoute>
                }
              >
                <Route path="dashboard" element={<FarmerDashboard />} />
                <Route path="insurance" element={<MyInsurance />} />
                <Route path="timeline" element={<CropTimeline />} />
                <Route path="crops" element={<MyCrops />} />
                <Route path="community" element={<Community />} />
                <Route path="archive" element={<CropArchive />} />
                <Route path="profile" element={<FarmerProfile />} />
                <Route index element={<Navigate to="/farmer/dashboard" replace />} />
              </Route>

              {/* ── 404 ─────────────────────────────────────── */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </AppProvider>
      </AuthProvider>
    </LanguageProvider>
  );
}
