import { Route, Routes } from "react-router-dom";
import { NewAppointments } from "./newAppointment";

const ControlTowerRoutes = () => (
  <Routes>
    <Route path="/new-appointment" element={<NewAppointments />} />
  </Routes>
);

export default ControlTowerRoutes;
