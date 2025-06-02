import { Navigate, Route, Routes } from "react-router-dom";

import MaintenanceControl from "./maintenanceControl";
import Monitoring from "./monitoring";
import DealershipMaintenanceMonitoringRoutes from "./maintenanceMonitoring/routes";
import DealershipAppointmentsRoutes from "./appointments/routes";
import KanbanPage from "./maintenanceMonitoring/kanban";

const DealershipRoutes = () => (
  <Routes>
    <Route
      path="/"
      element={<Navigate to="/dealership/maintenance-control" />}
    />
    <Route path="/monitoring" element={<Monitoring />} />
    <Route path="/maintenance-control" element={<MaintenanceControl />} />
    <Route path="/maintenance-monitoring" index element={<KanbanPage />} />
    <Route
      path="/appointments/*"
      index
      element={<DealershipAppointmentsRoutes />}
    />
  </Routes>
);

export default DealershipRoutes;
