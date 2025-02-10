import { Navigate, Route, Routes } from "react-router-dom";

import MaintenanceMonitoring from ".";
import Assessment from "./assessment";
import Report from "./report";
import MonitoringMaintenance from "../monitoringMaintenance";

const FleetManagerMaintenanceMonitoringRoutes = () => (
	<Routes>
		<Route path="/" element={<MonitoringMaintenance />} />
		<Route path="/monitoring" element={<MaintenanceMonitoring />} />
		<Route path="/report" element={<Report />} />
		<Route path="/assessment" element={<Assessment />} />
	</Routes>
);

export default FleetManagerMaintenanceMonitoringRoutes;
