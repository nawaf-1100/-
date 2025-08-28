import { useState, useEffect, useContext, createContext, ReactNode } from 'react';
import { User, AuthToken } from '@/types';
import { apiClient } from '@/utils/api';
import { useRouter } from 'next/router';
import toast from 'react-hot-toast';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (username: string, password: string) => Promise<boolean>;
  register: (userData: {
    email: string;
    username: string;
    full_name: string;
    password: string;
    company_name?: string;
    phone?: string;
    website?: string;
  }) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      const token = localStorage.getItem('auth_token');
      const userData = localStorage.getItem('user_data');

      if (token && userData) {
        setUser(JSON.parse(userData));
        // Verify token is still valid
        await apiClient.getCurrentUser();
      }
    } catch (error) {
      // Token is invalid, clear it
      localStorage.removeItem('auth_token');
      localStorage.removeItem('user_data');
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  const login = async (username: string, password: string): Promise<boolean> => {
    try {
      setLoading(true);
      const authData = await apiClient.login(username, password);
      setUser(authData.user);
      toast.success('تم تسجيل الدخول بنجاح');
      return true;
    } catch (error: any) {
      const message = error.response?.data?.detail || 'خطأ في تسجيل الدخول';
      toast.error(message);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const register = async (userData: {
    email: string;
    username: string;
    full_name: string;
    password: string;
    company_name?: string;
    phone?: string;
    website?: string;
  }): Promise<boolean> => {
    try {
      setLoading(true);
      const authData = await apiClient.register(userData);
      setUser(authData.user);
      toast.success('تم إنشاء الحساب بنجاح');
      return true;
    } catch (error: any) {
      const message = error.response?.data?.detail || 'خطأ في إنشاء الحساب';
      toast.error(message);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    apiClient.logout();
    setUser(null);
    toast.success('تم تسجيل الخروج بنجاح');
    router.push('/login');
  };

  const value = {
    user,
    loading,
    login,
    register,
    logout,
    isAuthenticated: !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default useAuth;