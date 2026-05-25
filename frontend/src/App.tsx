import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';
import Index from "./pages/LandingPage/index";
import RegistrationPage from './pages/Auth/RegistrationPage';
import PaidResidentsPage from './pages/Payment/PaidResidentsPage';
import AdminLoginPage from './pages/Auth/AdminLoginPage';
import AdminDashboardPage from './pages/Dashboard/AdminDashboardPage';
import RenewPaymentPage from './pages/Payment/RenewPaymentPage';
import ReceiptPage from './components/PaymentModal/ReceiptPage';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from "../../frontend/src/RootLayout/Layout"
import React from 'react';
import SupportPage from './pages/ContactUs/SupportPage';
import FaqPage from './pages/FAQ/FaqPage';
// import FailedPaymentModal from './components/PaymentModal/FailedPaymentModal';
import PaymentModal from "./components/PaymentModal/PaymentModal"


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
        {/* Parent Layout Route */}
        <Route element={<Layout />}>
          <Route path="/" element={<Index />} />
          <Route path="/register" element={<RegistrationPage />} />
          <Route path="/residents" element={<PaidResidentsPage />} />
          <Route path="/renew" element={<RenewPaymentPage />} />
          <Route path="/receipt/:transactionId" element={<ReceiptPage />} />
          <Route path="/support" element={<SupportPage />} />
          <Route path="/admin" element={<AdminLoginPage />} />
          <Route path='/payment' element={<PaidResidentsPage/>}/>
          <Route path='/renew' element={<RenewPaymentPage/>}/>
          <Route path='/dashboard' element={<AdminDashboardPage/>}/>
          <Route path='/faq' element={<FaqPage/>}/>
          {/* <Route path='/paid' element={<PaymentModal/>}/> */}
         
          <Route path="/admin/dashboard" element={
            <ProtectedRoute><AdminDashboardPage /></ProtectedRoute>
          } />
          </Route> 
        {/* Fallback route stays outside or inside depending on if it needs layout */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
