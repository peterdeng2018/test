import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import AppLayout from "@/components/layout/AppLayout";
import Dashboard from "@/pages/dashboard/Dashboard";
import Heatmap from "@/pages/heatmap/Heatmap";
import Graph from "@/pages/graph/Graph";
import AssetList from "@/pages/assets/AssetList";
import AssetDetail from "@/pages/assets/AssetDetail";
import CultivationList from "@/pages/cultivation/CultivationList";
import CultivationDetail from "@/pages/cultivation/CultivationDetail";
import Certificate from "@/pages/cultivation/Certificate";
import Portfolio from "@/pages/operations/Portfolio";
import ChangeManagement from "@/pages/operations/ChangeManagement";
import TransferManagement from "@/pages/operations/TransferManagement";
import ExitManagement from "@/pages/operations/ExitManagement";
import InventoryManagement from "@/pages/operations/InventoryManagement";
import RatingConfig from "@/pages/config/RatingConfig";
import CodingConfig from "@/pages/config/CodingConfig";
import CertificateTemplate from "@/pages/config/CertificateTemplate";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/heatmap" element={<Heatmap />} />
          <Route path="/graph" element={<Graph />} />
          <Route path="/assets" element={<AssetList />} />
          <Route path="/assets/:id" element={<AssetDetail />} />
          <Route path="/cultivation" element={<CultivationList />} />
          <Route path="/cultivation/:id" element={<CultivationDetail />} />
          <Route path="/cultivation/:id/certificate" element={<Certificate />} />
          <Route path="/operations/portfolio" element={<Portfolio />} />
          <Route path="/operations/change" element={<ChangeManagement />} />
          <Route path="/operations/transfer" element={<TransferManagement />} />
          <Route path="/operations/exit" element={<ExitManagement />} />
          <Route path="/operations/inventory" element={<InventoryManagement />} />
          <Route path="/config/rating" element={<RatingConfig />} />
          <Route path="/config/coding" element={<CodingConfig />} />
          <Route path="/config/certificate" element={<CertificateTemplate />} />
        </Route>
      </Routes>
    </Router>
  );
}
