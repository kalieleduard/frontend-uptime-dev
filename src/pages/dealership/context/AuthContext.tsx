import { createContext } from 'react';

export interface AuthContextType {
  user: Record<string, unknown>;
  getUser: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType>({
  user: {},
  getUser: () => { },
  isAuthenticated: false,
});

export default AuthContext;

