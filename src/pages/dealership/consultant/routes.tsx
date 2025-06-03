import { Navigate, Route, Routes } from "react-router-dom";

import MaintenanceControl from "./maintenanceControl";
import Monitoring from "./monitoring";
import DealershipAppointmentsRoutes from "./appointments/routes";
import MaintenanceMonitoring from "./maintenanceMonitoring";
import History from "./history";

const DealershipRoutes = () => (
  <Routes>
    <Route
      path="/"
      element={<Navigate to="/dealership/maintenance-control" />}
    />
    <Route path="/monitoring" element={<Monitoring />} />
    <Route path="/maintenance-control" element={<MaintenanceControl />} />
    <Route path="/maintenance-monitoring" index element={<MaintenanceMonitoring />} />
    <Route path="/history" index element={<History />} />
    <Route
      path="/appointments/*"
      index
      element={<DealershipAppointmentsRoutes />}
    />
  </Routes>
);

export default DealershipRoutes;
