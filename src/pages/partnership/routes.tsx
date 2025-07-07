import { Navigate, Route, Routes } from "react-router-dom";
import MaintenanceMonitoring from "./maintenanceMonitoring";
import History from "./history";

const PartnershipRoutes = (props: any) => (
  <Routes>
    <Route path="/" element={<Navigate to="/partnership/maintenance-monitoring" />} />
    <Route
      path="/maintenance-monitoring"
      index
      element={<MaintenanceMonitoring {...props} />}
    />
    <Route path="/history" index element={<History {...props} />} />
  </Routes>
);

export default PartnershipRoutes;
