import { Route, Routes } from "react-router-dom";

import MaintenanceMonitoring from "./deprecated/monitoring";
import Assessment from "./deprecated/monitoring/assessment";
import Report from "./deprecated/monitoring/report";
import MonitoringList from "./deprecated/list";

const DealershipMaintenanceMonitoringRoutes = () => (
  <Routes>
    <Route path="/" element={<MonitoringList />} />
    <Route path="/monitoring" element={<MaintenanceMonitoring />} />
    <Route path="/report" element={<Report />} />
    <Route path="/assessment" element={<Assessment />} />
  </Routes>
);

export default DealershipMaintenanceMonitoringRoutes;
