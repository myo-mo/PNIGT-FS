import { BrowserRouter, Routes, Route } from "react-router-dom";
import LoginPage from "../pages/auth/LoginPage";
import OtpPage from "../pages/auth/OtpPage";
import DashboardPage from "../pages/dashboard/DashboardPage";
import PortailPage from "../pages/portail/PortailPage";
import AgentsPage from "../pages/rh/AgentsPage";
import AgentDetailPage from "../pages/rh/AgentDetailPage"
import MutationsPage from "../pages/mutations/MutationsPage"
import MutationDetailPage from "../pages/mutations/MutationDetailPage"
import SignalPage from "../pages/signal/SignalPage"
import SignalTrackingPage from "../pages/signal/SignalTrackingPage"
import DisciplinePage from "../pages/discipline/DisciplinePage"
import StatsPage from "../pages/stats/StatsPage"
import SettingsPage from "../pages/settings/SettingsPage"
import PromotionsPage from "../pages/rh/PromotionsPage"
import RetraitesPage from "../pages/rh/RetraitesPage"
import KPIPage from "../pages/stats/KPIPage"
import IAPage from "../pages/ia/IAPage"
import SIGPage from "../pages/sig/SIGPage"
import AuditPage from "../pages/audit/AuditPage"
import AdminPage from "../pages/admin/AdminPage"    
import SignalAuditPage from "../pages/signal/SignalAuditPage"
import PortailFichePage from "../pages/portail/PortailFichePage"
import PortailDemandesPage from "../pages/portail/PortailDemandesPage"
import PortailParcoursPage from "../pages/portail/PortailParcoursPage"
import PortailFormationsPage from "../pages/portail/PortailFormationsPage"


export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/otp" element={<OtpPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/portail" element={<PortailPage />} />
        <Route path="/rh/agents" element={<AgentsPage />} />
        <Route path="/rh/agent/:id" element={<AgentDetailPage />}/>
        <Route path="/mutations"element={<MutationsPage />}/>
        <Route path="/mutations/:id" element={<MutationDetailPage />}/>
        <Route path="/signal"element={<SignalPage />}/>
        <Route path="/signal/suivi"element={<SignalTrackingPage />}/>
        <Route path="/discipline" element={<DisciplinePage />} />
        <Route path="/stats" element={<StatsPage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="/promotions" element={<PromotionsPage />} />
        <Route path="/retraites" element={<RetraitesPage />} />
        <Route path="/kpi" element={<KPIPage />} />
        <Route path="/ia" element={<IAPage />} />
        <Route path="/sig" element={<SIGPage />} />
        <Route path="/audit" element={<AuditPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/signal/audit" element={<SignalAuditPage />} />
        <Route path="/portail/fiche" element={<PortailFichePage />} />
        <Route path="/portail/demandes" element={<PortailDemandesPage />} />
        <Route path="/portail/parcours" element={<PortailParcoursPage />} />
        <Route path="/portail/formations" element={<PortailFormationsPage />} />
        

      </Routes>
    </BrowserRouter>
  );
}