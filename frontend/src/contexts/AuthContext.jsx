import { useEffect, useMemo, useState } from "react";
import {
  getCurrentUser,
  loginUser,
  logoutUser,
  registerUser,
} from "../services/authService";
import { AuthContext } from "./authContext";

function getErrorMessage(error, fallback) {
  return error.response?.data?.message || fallback;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let active = true;

    getCurrentUser()
      .then((currentUser) => {
        if (active) setUser(currentUser);
      })
      .catch((error) => {
        if (error.response?.status !== 401) {
          console.error("Gagal memulihkan sesi autentikasi:", error);
        }
        if (active) setUser(null);
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const value = useMemo(
    () => ({
      user,
      isLoading,
      isAuthenticated: Boolean(user),
      login: async (credentials) => {
        try {
          const authenticatedUser = await loginUser(credentials);
          setUser(authenticatedUser);
          return authenticatedUser;
        } catch (error) {
          throw new Error(
            getErrorMessage(error, "Login gagal. Silakan coba lagi."),
            { cause: error },
          );
        }
      },
      register: async (credentials) => {
        try {
          const registeredUser = await registerUser(credentials);
          setUser(registeredUser);
          return registeredUser;
        } catch (error) {
          throw new Error(
            getErrorMessage(error, "Registrasi gagal. Silakan coba lagi."),
            { cause: error },
          );
        }
      },
      logout: async () => {
        try {
          await logoutUser();
        } finally {
          setUser(null);
        }
      },
    }),
    [isLoading, user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
