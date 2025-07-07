import { Route, Routes } from "react-router-dom";
import ControlTowerMechanicalAssistanceRoutes from "./mechanicalAssistance/routes";

const ControlTowerRequestsRoutes = (props: any) => (
	<Routes>
		<Route path="/mechanical-assistance/*" element={<ControlTowerMechanicalAssistanceRoutes {...props} />} />
	</Routes>
);

export default ControlTowerRequestsRoutes;
