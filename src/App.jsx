import { Routes, Route } from 'react-router-dom';
import PublicLayout from './layouts/PublicLayout';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import RwbcisPage from './pages/RwbcisPage';
import FarmerCornerPage from './pages/FarmerCornerPage';
import PremiumCalculatorPage from './pages/PremiumCalculatorPage';
import ApplicationStatusPage from './pages/ApplicationStatusPage';
import CropLossReportingPage from './pages/CropLossReportingPage';
import DocumentsPage from './pages/DocumentsPage';
import DashboardPage from './pages/DashboardPage';
import InsuranceDirectoryPage from './pages/InsuranceDirectoryPage';
import HelpFaqPage from './pages/HelpFaqPage';
import ContactSupportPage from './pages/ContactSupportPage';
import TutorialsPage from './pages/TutorialsPage';
import AuthPage from './pages/AuthPage';
import ProtectedRoute from './components/ProtectedRoute';
import UserPortalPage from './pages/UserPortalPage';
import AdminPortalPage from './pages/AdminPortalPage';
import GovPortalPage from './pages/GovPortalPage';

export default function App() {
  return (
    <Routes>
      {/* Unified Auth Gateway */}
      <Route path="/auth" element={<AuthPage />} />

      {/* Protected Interconnected Portals */}
      <Route
        path="/user/*"
        element={
          <ProtectedRoute allowedRoles={['owner_farmer', 'renter_farmer', 'farm_assistant']}>
            <UserPortalPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/*"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <AdminPortalPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/gov/*"
        element={
          <ProtectedRoute allowedRoles={['gov_officer']}>
            <GovPortalPage />
          </ProtectedRoute>
        }
      />

      {/* Public PMFBY Portal */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/rwbcis" element={<RwbcisPage />} />
        <Route path="/farmer-corner" element={<FarmerCornerPage />} />
        <Route path="/premium-calculator" element={<PremiumCalculatorPage />} />
        <Route path="/application-status" element={<ApplicationStatusPage />} />
        <Route path="/crop-loss-reporting" element={<CropLossReportingPage />} />
        <Route path="/documents" element={<DocumentsPage />} />
        <Route path="/tutorials" element={<TutorialsPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/insurance-directory" element={<InsuranceDirectoryPage />} />
        <Route path="/help" element={<HelpFaqPage />} />
        <Route path="/contact" element={<ContactSupportPage />} />
        <Route path="*" element={<HomePage />} />
      </Route>
    </Routes>
  );
}
