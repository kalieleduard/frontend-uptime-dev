import { Navigate, Route, Routes } from "react-router-dom";
import Monitoring from "./monitoring";
import ControlTowerAppointmentsRoutes from "./appointments/routes";
import ControlTowerRequestsRoutes from "./requests/routes";
import History from "./history";
import MaintenanceMonitoring from "./maintenanceMonitoring";
// import BoxControl from "./boxControl";

const ControlTowerRoutes = (props: any) => (
  <Routes>
    <Route path="/" element={<Navigate to="/control-tower/monitoring" />} />
    <Route path="/monitoring" element={<Monitoring {...props} />} />
    <Route
      path="/maintenance-monitoring"
      index
      element={<MaintenanceMonitoring {...props} />}
    />
    <Route
      path="/appointments/*"
      index
      element={<ControlTowerAppointmentsRoutes {...props} />}
    />
    <Route path="/requests/*" index element={<ControlTowerRequestsRoutes {...props} />} />
    <Route path="/history" index element={<History {...props} />} />
    {/* <Route path="/box-control" index element={<BoxControl />} /> */}
  </Routes>
);

export default ControlTowerRoutes;
