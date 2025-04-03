import { Route, Routes } from "react-router-dom";

import AppointmentList from "./list";
import Appointment from "./appointment";
import Details from "./details";

const ControlTowerAppointmentsRoutes = () => (
	<Routes>
		<Route path="/" element={<AppointmentList />} />
		<Route path="/:id" element={<Details />} />
		<Route path="/appointment" element={<Appointment />} />
	</Routes>
);

export default ControlTowerAppointmentsRoutes;
