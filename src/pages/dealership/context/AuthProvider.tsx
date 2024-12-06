import { useState, ReactNode } from 'react';
import AuthContext from './AuthContext';


const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<any>();

  const getUser = () => {
    setUser({ name: 'Test User' });
  };

  const value = {
    user,
    getUser,
    isAuthenticated: !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export default AuthProvider;
