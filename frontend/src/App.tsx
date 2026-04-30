import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import LandingPage from './pages/LandingPage';
import RegistrationPage from './pages/RegistrationPage';
import PaidResidentsPage from './pages/PaidResidentsPage';
import AdminLoginPage from './pages/AdminLoginPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import RenewPaymentPage from './pages/RenewPaymentPage';
import ReceiptPage from './components/payment/ReceiptPage';
import ProtectedRoute from './components/layout/ProtectedRoute';

function App() {
  return (
    <BrowserRouter>
      <ToastContainer
        position="top-right"
        autoClose={4000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        theme="light"
        toastStyle={{ fontFamily: 'Inter, sans-serif', fontSize: '14px' }}
      />
      <Routes>
        <Route path="/"                element={<LandingPage />} />
        <Route path="/register"        element={<RegistrationPage />} />
        <Route path="/residents"       element={<PaidResidentsPage />} />
        <Route path="/renew"           element={<RenewPaymentPage />} />
        <Route path="/receipt/:transactionId" element={<ReceiptPage />} />
        <Route path="/admin"           element={<AdminLoginPage />} />
        <Route path="/admin/dashboard" element={
          <ProtectedRoute><AdminDashboardPage /></ProtectedRoute>
        } />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
