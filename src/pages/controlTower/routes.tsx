import { Navigate, Route, Routes } from "react-router-dom";
import Monitoring from "./monitoring";
import ControlTowerAppointmentsRoutes from "./appointments/routes";
import ControlTowerRequestsRoutes from "./requests/routes";
import History from "./history";
import MaintenanceMonitoring from "./maintenanceMonitoring";
// import BoxControl from "./boxControl";

const ControlTowerRoutes = () => (
  <Routes>
    <Route path="/" element={<Navigate to="/control-tower/monitoring" />} />
    <Route path="/monitoring" element={<Monitoring />} />
    <Route
      path="/maintenance-monitoring"
      index
      element={<MaintenanceMonitoring />}
    />
    <Route
      path="/appointments/*"
      index
      element={<ControlTowerAppointmentsRoutes />}
    />
    <Route path="/requests/*" index element={<ControlTowerRequestsRoutes />} />
    <Route path="/history" index element={<History />} />
    {/* <Route path="/box-control" index element={<BoxControl />} /> */}
  </Routes>
);

export default ControlTowerRoutes;
