import { Navigate, Route, Routes } from "react-router-dom"

import Consultants from "./consultants/list";

const BackofficeRoutes = (props: any) => (
  <Routes>
    <Route path="/" element={<Navigate to="/backoffice/consultants" />} />
    <Route path="/consultants" element={<Consultants {...props} />} />
  </Routes>
);

export default BackofficeRoutes;    