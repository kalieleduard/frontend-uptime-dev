import { Route, Routes } from "react-router-dom";

import Assistance from "./assistance";
import Details from "./details";

const ControlTowerMechanicalAssistanceRoutes = () => (
	<Routes>
		{/* <Route path="/" element={<AppointmentList />} /> */}
		<Route path="/assistance" element={<Assistance />} />
		<Route path="/assistance/:id" element={<Details />} />
	</Routes>
);

export default ControlTowerMechanicalAssistanceRoutes;
