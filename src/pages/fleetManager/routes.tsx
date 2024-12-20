import { Navigate, Route, Routes } from "react-router-dom";

import PreventiveMaintenance from "./preventiveMaintenance";
import MyAppointments from "./myAppointments";

const FleetManagerRoutes = () => (
  <Routes>
    <Route
      path="/"
      element={<Navigate to="/fleet-manager/preventive-maintenance" />}
    />
    <Route
      path="/preventive-maintenance"
      element={<PreventiveMaintenance />}
    />
    <Route
      path="/my-appointments"
      element={<MyAppointments />}
    />
  </Routes>
);

export default FleetManagerRoutes;
