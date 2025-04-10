import { Navigate, Route, Routes } from "react-router-dom";

import MechanicSchedule from "./schedule";

const DealershipMechanicRoutes = () => (
  <Routes>
    <Route path="/" element={<Navigate to="/dealership/mechanic/schedule" />} />
    <Route path="/schedule" element={<MechanicSchedule />} />
  </Routes>
);

export default DealershipMechanicRoutes;
