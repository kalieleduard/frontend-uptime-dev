import { Navigate, Route, Routes } from "react-router-dom";
import Monitoring from "./monitoring";
import ControlTowerAppointmentsRoutes from "./appointments/routes";
import ControlTowerRequestsRoutes from "./requests/routes";
import History from "./history";
import KanbanPage from "./maintenanceMonitoring/kanban";

const ControlTowerRoutes = () => (
  <Routes>
    <Route path="/" element={<Navigate to="/control-tower/monitoring" />} />
    <Route path="/monitoring" element={<Monitoring />} />
    <Route path="/maintenance-monitoring" index element={<KanbanPage />}/>
    <Route path="/appointments/*" index element={<ControlTowerAppointmentsRoutes />} />
    <Route path="/requests/*" index element={<ControlTowerRequestsRoutes />} />
    <Route path="/history" index element={<History />} />
  </Routes>
);

export default ControlTowerRoutes;
