import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { api } from "../lib/api";

const AuthContext = createContext(null);

const CURRENT_USER_KEY = "mixmatch_current_user";

function getSavedCurrentUser() {
  try {
    const raw = localStorage.getItem(CURRENT_USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function persistCurrentUser(user) {
  if (user) {
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
    return;
  }
  localStorage.removeItem(CURRENT_USER_KEY);
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(getSavedCurrentUser);
  const [isBootstrapping, setIsBootstrapping] = useState(true);

  useEffect(() => {
    let active = true;

    async function bootstrap() {
      const token = api.token.get();
      if (!token) {
        if (active) {
          setIsBootstrapping(false);
        }
        return;
      }

      try {
        const result = await api.auth.me();
        if (active) {
          setCurrentUser(result.user);
          persistCurrentUser(result.user);
        }
      } catch {
        api.token.clear();
        if (active) {
          setCurrentUser(null);
          persistCurrentUser(null);
        }
      } finally {
        if (active) {
          setIsBootstrapping(false);
        }
      }
    }

    bootstrap();

    return () => {
      active = false;
    };
  }, []);

  const register = async ({ fullName, username, email, password }) => {
    try {
      const result = await api.auth.register({ fullName, username, email, password });
      api.token.set(result.token);
      setCurrentUser(result.user);
      persistCurrentUser(result.user);
      return { ok: true, user: result.user };
    } catch (error) {
      return { ok: false, message: error.message || "Registration failed." };
    }
  };

  const login = async ({ emailOrUsername, password }) => {
    try {
      const result = await api.auth.login({ emailOrUsername, password });
      api.token.set(result.token);
      setCurrentUser(result.user);
      persistCurrentUser(result.user);
      return { ok: true, user: result.user };
    } catch (error) {
      return { ok: false, message: error.message || "Login failed." };
    }
  };

  const logout = () => {
    api.token.clear();
    setCurrentUser(null);
    persistCurrentUser(null);
  };

  const value = useMemo(
    () => ({
      currentUser,
      register,
      login,
      logout,
      isBootstrapping,
      isAuthenticated: Boolean(currentUser),
    }),
    [currentUser, isBootstrapping]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
