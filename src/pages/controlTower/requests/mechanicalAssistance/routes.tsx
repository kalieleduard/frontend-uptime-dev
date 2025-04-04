import { Route, Routes } from "react-router-dom";

import MechanicalAssistanceList from "./list";
import MechanicalAssistanceForm from "./assistance";
import Details from "./details";

const ControlTowerMechanicalAssistanceRoutes = () => (
	<Routes>
		<Route path="/" element={<MechanicalAssistanceList />} />
		<Route path="/assistance" element={<MechanicalAssistanceForm />} />
		<Route path="/assistance/:id" element={<Details />} />
	</Routes>
);

export default ControlTowerMechanicalAssistanceRoutes;
