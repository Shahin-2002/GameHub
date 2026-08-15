'use client';

import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { showToast, showSuccessAlert } from '@/utils/swal';

const AuthContext = createContext({
  user: null,
  isLoggedIn: false,
  isLoading: true,
  fetchUser: async () => {},
  logout: async () => {},
  setUserDirectly: () => {},
});

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/v1';

  // دریافت اطلاعات کاربر لاگین شده از کوکی HttpOnly
  const fetchUser = useCallback(async () => {
    try {
      const res = await fetch(`${API_URL}/auth/me`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
      });

      if (res.ok) {
        const data = await res.json();
        setUser(data.user);
        setIsLoggedIn(true);
      } else {
        setUser(null);
        setIsLoggedIn(false);
      }
    } catch {
      setUser(null);
      setIsLoggedIn(false);
    } finally {
      setIsLoading(false);
    }
  }, [API_URL]);

  // بررسی وضعیت لاگین در اولین بارگذاری
  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  // خروج از حساب کاربری
  const logout = async () => {
    try {
      await fetch(`${API_URL}/auth/logout`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
      });
    } catch {
      // ادامه روال حتی در صورت خطای شبکه
    }

    setUser(null);
    setIsLoggedIn(false);
    showToast('success', 'با موفقیت از حساب کاربری خارج شدید.');
  };

  const setUserDirectly = (userData) => {
    setUser(userData);
    setIsLoggedIn(!!userData);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoggedIn,
        isLoading,
        fetchUser,
        logout,
        setUserDirectly,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
