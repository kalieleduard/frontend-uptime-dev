import { Navigate, Route, Routes } from "react-router-dom";

import MaintenanceControl from "./pages/maintenanceControl";
import MaintenanceMonitoring from "./pages/maintenanceMonitoring";
import NewAppointment from "./pages/newAppointment";
import MyAppointmens from "./pages/myAppointments";

const DealershipRoutes = () => (
  <Routes>
    <Route path="/" element={<Navigate to="/dealership/maintenance-control" />} />
    <Route path="/maintenance-control" element={<MaintenanceControl />} />
    <Route path="/maintenance-monitoring" element={<MaintenanceMonitoring />} />
    <Route path="/my-appointments" element={<MyAppointmens />} />
    <Route path="/new-appointment" element={<NewAppointment />} />
  </Routes>
);

export default DealershipRoutes;
