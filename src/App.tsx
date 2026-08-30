import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import { Layout } from './components/layout/Layout';
import { LoginPage } from './pages/auth/LoginPage';

// Customer Pages
import { CustomerDashboard } from './pages/customer/CustomerDashboard';
import { MyVehiclesPage } from './pages/customer/MyVehiclesPage';
import { VehicleHealthPage } from './pages/customer/VehicleHealthPage';
import { BookServicePage } from './pages/customer/BookServicePage';
import { CustomerRequestsPage } from './pages/customer/CustomerRequestsPage';
import { EstimateReviewPage } from './pages/customer/EstimateReviewPage';
import { ServiceTrackingPage } from './pages/customer/ServiceTrackingPage';
import { ServiceHistoryPage } from './pages/customer/ServiceHistoryPage';
import { CustomerNotificationsPage } from './pages/customer/CustomerNotificationsPage';

// Advisor Pages
import { AdvisorDashboard } from './pages/advisor/AdvisorDashboard';
import { AdvisorQueuePage } from './pages/advisor/AdvisorQueuePage';
import { AdvisorInspectionPage } from './pages/advisor/AdvisorInspectionPage';
import { AdvisorEstimatePage } from './pages/advisor/AdvisorEstimatePage';
import { AdvisorAssignPage } from './pages/advisor/AdvisorAssignPage';

// Technician Pages
import { TechnicianDashboard } from './pages/technician/TechnicianDashboard';
import { TechnicianExecutionPage } from './pages/technician/TechnicianExecutionPage';

// Admin Pages
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { AdminTechniciansPage } from './pages/admin/AdminTechniciansPage';

const AppRoutes: React.FC = () => {
  const { role } = useApp();

  const getRoleHome = () => {
    switch (role) {
      case 'CUSTOMER':
        return '/customer';
      case 'SERVICE_ADVISOR':
        return '/advisor';
      case 'TECHNICIAN':
        return '/technician';
      case 'ADMIN':
        return '/admin';
      default:
        return '/login';
    }
  };

  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />

      {/* Main Authenticated Layout Routes */}
      <Route path="/" element={<Layout />}>
        <Route index element={<Navigate to={getRoleHome()} replace />} />

        {/* Customer Routes */}
        <Route path="customer" element={<CustomerDashboard />} />
        <Route path="customer/vehicles" element={<MyVehiclesPage />} />
        <Route path="customer/health" element={<VehicleHealthPage />} />
        <Route path="customer/book-service" element={<BookServicePage />} />
        <Route path="customer/requests" element={<CustomerRequestsPage />} />
        <Route path="customer/estimate/:serviceId" element={<EstimateReviewPage />} />
        <Route path="customer/tracking" element={<ServiceTrackingPage />} />
        <Route path="customer/tracking/:serviceId" element={<ServiceTrackingPage />} />
        <Route path="customer/history" element={<ServiceHistoryPage />} />
        <Route path="customer/notifications" element={<CustomerNotificationsPage />} />

        {/* Advisor Routes */}
        <Route path="advisor" element={<AdvisorDashboard />} />
        <Route path="advisor/queue" element={<AdvisorQueuePage />} />
        <Route path="advisor/inspection/:serviceId" element={<AdvisorInspectionPage />} />
        <Route path="advisor/estimate/:serviceId" element={<AdvisorEstimatePage />} />
        <Route path="advisor/assign/:serviceId" element={<AdvisorAssignPage />} />

        {/* Technician Routes */}
        <Route path="technician" element={<TechnicianDashboard />} />
        <Route path="technician/execution/:serviceId" element={<TechnicianExecutionPage />} />

        {/* Admin Routes */}
        <Route path="admin" element={<AdminDashboard />} />
        <Route path="admin/technicians" element={<AdminTechniciansPage />} />
      </Route>

      {/* Catch-all fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
