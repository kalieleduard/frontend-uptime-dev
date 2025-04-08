import { Route, Routes } from "react-router-dom";

import MechanicalAssistanceList from "./list";
import MechanicalAssistanceForm from "./assistance";
import Details from "./details";
import NewAssistance from "./assistance/newOccurrence";

const ControlTowerMechanicalAssistanceRoutes = () => (
  <Routes>
    <Route path="/" element={<MechanicalAssistanceList />} />
    <Route path="/assistance" element={<MechanicalAssistanceForm />} />
    <Route path="/assistance/:id" element={<Details />} />
    <Route path="/assistance/new" element={<NewAssistance />} />
  </Routes>
);

export default ControlTowerMechanicalAssistanceRoutes;
