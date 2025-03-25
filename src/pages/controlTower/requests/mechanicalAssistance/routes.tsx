import { Route, Routes } from "react-router-dom";

import Assistance from "./assistance";

const ControlTowerMechanicalAssistanceRoutes = () => (
	<Routes>
		{/* <Route path="/" element={<AppointmentList />} /> */}
		<Route path="/assistance" element={<Assistance />} />
	</Routes>
);

export default ControlTowerMechanicalAssistanceRoutes;
