import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";
import { authApi } from "../api/authApi";
import type { LoginRequest } from "../types/auth";

type AuthUser = {
  id: number;
  name: string;
  email: string;
  department: string;
  role: "User" | "Admin";
};

type AuthContextType = {
  user: AuthUser | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (data: LoginRequest) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

function getStoredUser(): AuthUser | null {
  const savedUser = localStorage.getItem("user");

  if (!savedUser) {
    return null;
  }

  try {
    return JSON.parse(savedUser) as AuthUser;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(() =>
    localStorage.getItem("token")
  );

  const [user, setUser] = useState<AuthUser | null>(() =>
    getStoredUser()
  );

  async function login(data: LoginRequest) {
    const response = await authApi.login(data);

    const loggedInUser: AuthUser = {
      id: response.id,
      name: response.name,
      email: response.email,
      department: response.department,
      role: response.role,
    };

    localStorage.setItem("token", response.token);
    localStorage.setItem("user", JSON.stringify(loggedInUser));

    setToken(response.token);
    setUser(loggedInUser);
  }

  function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    // Önceki sistemden kalan değerleri de temizliyoruz.
    localStorage.removeItem("role");
    localStorage.removeItem("name");
    localStorage.removeItem("userId");

    setToken(null);
    setUser(null);
  }

  const isAuthenticated = token !== null && user !== null;

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (context === undefined) {
    throw new Error("useAuth, AuthProvider içerisinde kullanılmalıdır.");
  }

  return context;
}