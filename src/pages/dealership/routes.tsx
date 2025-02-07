import { Navigate, Route, Routes } from "react-router-dom";

import MaintenanceControl from "./maintenanceControl";
import NewAppointment from "./newAppointment";
import MyAppointmens from "./myAppointments";
import Monitoring from "./monitoring";
import DealershipMaintenanceMonitoringRoutes from "./maitenanceMonitoring/routes";
import MonitoringMaintenance from "./monitoringMaintenance";

const DealershipRoutes = () => (
  <Routes>
    <Route
      path="/"
      element={<Navigate to="/dealership/maintenance-control" />}
    />
    <Route path="/maintenance-control" element={<MaintenanceControl />} />
    <Route
      path="/monitoring-management"
      element={<MonitoringMaintenance scheduling={undefined} />}
    />
    <Route
      path="/maintenance-monitoring/*"
      index
      element={<DealershipMaintenanceMonitoringRoutes />}
    />
    <Route path="/monitoring" element={<Monitoring />} />
    <Route path="/my-appointments" element={<MyAppointmens />} />
    <Route path="/new-appointment" element={<NewAppointment />} />
  </Routes>
);

export default DealershipRoutes;
