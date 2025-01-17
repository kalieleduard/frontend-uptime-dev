import { Navigate, Route, Routes } from "react-router-dom";

import MaintenanceMonitoring from ".";
import Assessment from "./assessment";
import Report from "./report";

const FleetManagerMaintenanceMonitoringRoutes = () => (
	<Routes>
		<Route path="/" element={<Navigate to="/fleet-manager/maintenance-monitoring/monitoring" />} />
		<Route path="/monitoring" element={<MaintenanceMonitoring />} />
		<Route path="/report" element={<Report />} />
		<Route path="/assessment" element={<Assessment />} />
	</Routes>
);

export default FleetManagerMaintenanceMonitoringRoutes;
