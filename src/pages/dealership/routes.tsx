import { Navigate, Route, Routes } from "react-router-dom";

import MaintenanceControlContainer from "./pages/maintenanceControl/MaintenanceControlContainer";
import MaintenanceMonitoringContainer from "./pages/maintenanceMonitoring/MaintenanceMonitoringContainer";
import MyAppointmensContainer from "./pages/myAppointments/MyAppointmentsContainer";

const DealershipRoutes = () => (
  <Routes>
    <Route
      path="/"
      element={<Navigate to="/dealership/maintenance-control" />}
    />
    <Route
      path="/maintenance-control"
      element={<MaintenanceControlContainer />}
    />
    <Route
      path="/maintenance-monitoring"
      element={<MaintenanceMonitoringContainer />}
    />
    <Route path="/my-appointments" element={<MyAppointmensContainer />} />
  </Routes>
);

export default DealershipRoutes;
