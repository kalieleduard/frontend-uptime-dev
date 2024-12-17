import { useState, ReactNode, useEffect } from 'react';
import { createContext } from 'react';

export interface AuthContextType {
  user: IUser | undefined;
  isAuthenticated: boolean;
}

export const AuthContext = createContext<AuthContextType>({
  user: undefined,
  isAuthenticated: false,
});

const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<IUser>();
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);

  useEffect(() => {
    const getUser = async () => {
      setUser({ 
        id: 1,
        name: 'Test User',
        email: 'test@email.com',
        phone: '123-456-7890',
      });

      setIsAuthenticated(!!user);
    };

    getUser();
  });


  const value = {
    user,
    isAuthenticated,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export default AuthProvider;
