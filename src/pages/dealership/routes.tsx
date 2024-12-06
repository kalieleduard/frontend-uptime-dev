import { Route, Routes } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';

export default () => {
  return (
    <Routes>
      <Route 
        path="dashboard" 
        element={<ProtectedRoute><div>Dashboard</div></ProtectedRoute>} 
      />
    </Routes>
  );
}
