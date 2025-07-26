import { Route, Routes } from "react-router-dom";

import MechanicalAssistanceList from "./list";
import MechanicalAssistanceForm from "./assistance";
import Details from "./details";
import NewAssistance from "./assistance/newOccurrence";

const ControlTowerMechanicalAssistanceRoutes = (props: any) => (
  <Routes>
    <Route path="/" element={<MechanicalAssistanceList {...props} />} />
    <Route path="/assistance" element={<MechanicalAssistanceForm {...props} />} />
    <Route path="/assistance/:id" element={<Details {...props} />} />
    <Route path="/assistance/new" element={<NewAssistance {...props} />} />
  </Routes>
);

export default ControlTowerMechanicalAssistanceRoutes;
