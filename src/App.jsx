import { Navigate, Route, Routes } from 'react-router-dom';
import DashboardLayout from './components/layout/DashboardLayout';
import DashboardPage from './pages/DashboardPage';
import UploadCsvPage from './pages/UploadCsvPage';
import PredictionsPage from './pages/PredictionsPage';
import AnalyticsPage from './pages/AnalyticsPage';
import BranchManagementPage from './pages/BranchManagementPage';
import ReportsPage from './pages/ReportsPage';
import SubscriptionPage from './pages/SubscriptionPage';
import SettingsPage from './pages/SettingsPage';
import UploadHistoryPage from './pages/UploadHistoryPage';
import HomePage from './pages/HomePage';
import InventoryAgingPage from './pages/InventoryAgingPage';
import IntegrationsPage from './pages/IntegrationsPage';

function DashboardRoutes() {
  return (
    <DashboardLayout>
      <Routes>
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/upload" element={<UploadCsvPage />} />
        <Route path="/predictions" element={<PredictionsPage />} />
        <Route path="/analytics" element={<AnalyticsPage />} />
        <Route path="/branches" element={<BranchManagementPage />} />
        <Route path="/reports" element={<ReportsPage />} />
        <Route path="/upload-history" element={<UploadHistoryPage />} />
        <Route path="/subscription" element={<SubscriptionPage />} />
        <Route path="/inventory" element={<InventoryAgingPage />} />
        <Route path="/integrations" element={<IntegrationsPage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </DashboardLayout>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/*" element={<DashboardRoutes />} />
    </Routes>
  );
}

export default App;
