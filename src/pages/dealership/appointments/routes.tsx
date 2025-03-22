import { Route, Routes } from "react-router-dom";

import AppointmentList from "./list";
import Appointment from "./appointment";

const DealershipAppointmentsRoutes = () => (
  <Routes>
    <Route path="/" element={<AppointmentList />}/>
    <Route path="/appointment" element={<Appointment />} />
  </Routes>
);

export default DealershipAppointmentsRoutes;