import { Navigate, Route, Routes } from "react-router-dom";

import PreventiveMaintenance from "./preventiveMaintenance";
import FleetManagerAppointmentsRoutes from "./appointments/routes";
import History from "./history";
import KanbanPage from "./maintenanceMonitoring/kanban";

const FleetManagerRoutes = () => (
  <Routes>
    <Route path="/" element={<Navigate to="/fleet-manager/preventive-maintenance" />} />
    <Route path="/preventive-maintenance" element={<PreventiveMaintenance />} />
    <Route path="/maintenance-monitoring" index element={<KanbanPage persona="MANAGER" />} />
    <Route path="/appointments/*" index element={<FleetManagerAppointmentsRoutes />} />
    <Route path="/history" index element={<History />} />
  </Routes>
);

export default FleetManagerRoutes;
