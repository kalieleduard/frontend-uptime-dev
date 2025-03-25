import { Route, Routes } from "react-router-dom";
import ControlTowerMechanicalAssistanceRoutes from "./mechanicalAssistance/routes";

const ControlTowerRequestsRoutes = () => (
	<Routes>
		<Route path="/mechanical-assistance/*" element={<ControlTowerMechanicalAssistanceRoutes />} />
	</Routes>
);

export default ControlTowerRequestsRoutes;
