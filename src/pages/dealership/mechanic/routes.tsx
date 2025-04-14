import { Navigate, Route, Routes } from "react-router-dom";

import MechanicSchedule from "./requests";

const DealershipMechanicRoutes = () => (
  <Routes>
    <Route path="/" element={<Navigate to="/dealership/mechanic/requests" />} />
    <Route path="/requests" element={<MechanicSchedule />} />
  </Routes>
);

export default DealershipMechanicRoutes;
