import { Navigate, Route, Routes } from "react-router-dom";

import PreventiveMaintenance from "./preventiveMaintenance";
import FleetManagerAppointmentsRoutes from "./appointments/routes";
import History from "./history";
import MaintenanceMonitoring from "./maintenanceMonitoring";

const FleetManagerRoutes = () => (
  <Routes>
    <Route path="/" element={<Navigate to="/fleet-manager/preventive-maintenance" />} />
    <Route path="/preventive-maintenance" element={<PreventiveMaintenance />} />
    <Route path="/maintenance-monitoring" index element={<MaintenanceMonitoring />} />
    <Route path="/appointments/*" index element={<FleetManagerAppointmentsRoutes />} />
    <Route path="/history" index element={<History />} />
  </Routes>
);

export default FleetManagerRoutes;
