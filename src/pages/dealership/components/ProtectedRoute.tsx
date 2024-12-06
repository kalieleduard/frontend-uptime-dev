import { ReactNode, useContext } from 'react';
import { Navigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';

const ProtectedRoute = ({ children }: { children: ReactNode }) => {
	const { isAuthenticated } = useContext(AuthContext);
	if (isAuthenticated) {
		return <>{children}</>;
	}
	return <Navigate to="/" />;
};

export default ProtectedRoute;
