import { Navigate, Route, Routes } from "react-router-dom";
import MaintenanceMonitoring from "./maintenanceMonitoring";
import History from "./history";

const PartnershipRoutes = () => (
  <Routes>
    <Route path="/" element={<Navigate to="/partnership/maintenance-monitoring" />} />
    <Route
      path="/maintenance-monitoring"
      index
      element={<MaintenanceMonitoring />}
    />
    <Route path="/history" index element={<History />} />
  </Routes>
);

export default PartnershipRoutes;
