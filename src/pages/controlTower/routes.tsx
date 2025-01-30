import { Route, Routes } from "react-router-dom";
import { MyAppointmens } from "./myAppointments";
import { NewAppointments } from "./newAppointment";

const ControlTowerRoutes = () => (
  <Routes>
    <Route path="/my-appointments" element={<MyAppointmens />} />
    <Route path="/new-appointment" element={<NewAppointments />} />
  </Routes>
);

export default ControlTowerRoutes;
