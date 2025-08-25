import React, { createContext, useState, useEffect, useContext, ReactNode } from 'react';
import { AuthUser, observarAuthState, loginUsuario, logoutUsuario, registrarUsuario, redefinirSenha } from '../firebase/auth';

interface AuthContextData {
  user: AuthUser | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<AuthUser>;
  logout: () => Promise<void>;
  register: (email: string, password: string, displayName: string, tipo: string, matricula?: string) => Promise<AuthUser>;
  resetPassword: (email: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextData>({} as AuthContextData);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = observarAuthState((user) => {
      setUser(user);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const login = async (email: string, password: string): Promise<AuthUser> => {
    const user = await loginUsuario(email, password);
    setUser(user);
    return user;
  };

  const logout = async (): Promise<void> => {
    await logoutUsuario();
    setUser(null);
  };

  const register = async (email: string, password: string, displayName: string, tipo: string, matricula?: string): Promise<AuthUser> => {
    const user = await registrarUsuario(email, password, displayName, tipo, matricula);
    setUser(user);
    return user;
  };

  const resetPassword = async (email: string): Promise<void> => {
    await redefinirSenha(email);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        logout,
        register,
        resetPassword
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}; 