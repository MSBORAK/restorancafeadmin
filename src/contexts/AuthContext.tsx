import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User } from '../types';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Token kontrolü ve kullanıcı bilgilerini yükle
    const token = localStorage.getItem('token');
    if (token) {
      // Mock kullanıcı verisi - gerçek uygulamada API'den gelecek
      const mockUser: User = {
        id: '1',
        name: 'Admin Kullanıcı',
        email: 'admin@restoran.com',
        role: 'admin',
        avatar: '',
        createdAt: new Date().toISOString(),
        lastLogin: new Date().toISOString(),
      };
      setUser(mockUser);
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true);
    try {
      // Mock login - gerçek uygulamada API çağrısı yapılacak
      if (email === 'admin@restoran.com' && password === 'admin123') {
        const mockUser: User = {
          id: '1',
          name: 'Admin Kullanıcı',
          email: 'admin@restoran.com',
          role: 'admin',
          avatar: '',
          createdAt: new Date().toISOString(),
          lastLogin: new Date().toISOString(),
        };
        
        localStorage.setItem('token', 'mock-jwt-token');
        setUser(mockUser);
        setIsLoading(false);
        return true;
      }
      setIsLoading(false);
      return false;
    } catch (error) {
      setIsLoading(false);
      return false;
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  const value: AuthContextType = {
    user,
    login,
    logout,
    isLoading,
    isAuthenticated: !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
