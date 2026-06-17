import { BrowserRouter, Routes, Route } from "react-router-dom";
import LoginPage from "../pages/auth/LoginPage";
import OtpPage from "../pages/auth/OtpPage";
import DashboardPage from "../pages/dashboard/DashboardPage";
import PortailPage from "../pages/portail/PortailPage";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/otp" element={<OtpPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/portail" element={<PortailPage />} />
      </Routes>
    </BrowserRouter>
  );
}