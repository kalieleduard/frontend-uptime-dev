import { Navigate, Route, Routes } from "react-router-dom";
import Monitoring from "./monitoring";
import ControlTowerMaintenanceMonitoringRoutes from "./maintenanceMonitoring/routes";
import ControlTowerAppointmentsRoutes from "./appointments/routes";
import ControlTowerRequestsRoutes from "./requests/routes";

const ControlTowerRoutes = () => (
  <Routes>
    <Route path="/" element={<Navigate to="/control-tower/monitoring" />} />
    <Route path="/monitoring" element={<Monitoring />} />
    <Route path="/maintenance-monitoring/*" index element={<ControlTowerMaintenanceMonitoringRoutes />} />
    <Route path="/appointments/*" index element={<ControlTowerAppointmentsRoutes />} />
    <Route path="/requests/*" index element={<ControlTowerRequestsRoutes />} />
  </Routes>
);

export default ControlTowerRoutes;
