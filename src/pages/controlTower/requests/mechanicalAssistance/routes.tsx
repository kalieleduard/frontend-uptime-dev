import { Route, Routes } from "react-router-dom";

import Assistance from "./assistance";
import Details from "./details";
import NewAssistance from "./assistance/newOccurrence";

const ControlTowerMechanicalAssistanceRoutes = () => (
  <Routes>
    {/* <Route path="/" element={<AppointmentList />} /> */}
    <Route path="/assistance" element={<Assistance />} />
    <Route path="/assistance/:id" element={<Details />} />
    <Route path="/assistance/new" element={<NewAssistance />} />
  </Routes>
);

export default ControlTowerMechanicalAssistanceRoutes;
