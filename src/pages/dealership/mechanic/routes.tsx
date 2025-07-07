import { Navigate, Route, Routes } from "react-router-dom";

import MechanicSchedule from "./requests";

const DealershipMechanicRoutes = (props: any) => (
  <Routes>
    <Route path="/" element={<Navigate to="/dealership/mechanic/requests" />} />
    <Route path="/requests" element={<MechanicSchedule {...props} />} />
  </Routes>
);

export default DealershipMechanicRoutes;
