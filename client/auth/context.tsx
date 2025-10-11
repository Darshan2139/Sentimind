import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { AuthLoginResponse, RegisterCompanyResponse, BrandProfile } from "@shared/auth";

import type { Role } from "@shared/auth";

interface AuthState {
  token: string | null;
  role: Role | null;
  user: any | null;
}

const AuthCtx = createContext<{
  state: AuthState;
  login: (email: string, password: string) => Promise<void>;
  registerCompany: (
    companyName: string,
    email: string,
    password: string,
    profile?: BrandProfile,
  ) => Promise<void>;
  updateUser: (partial: any) => void;
  logout: () => void;
}>({
  state: { token: null, role: null, user: null },
  async login() {},
  async registerCompany() {},
  updateUser() {},
  logout() {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AuthState>(() => {
    const token = localStorage.getItem("auth.token");
    const role = localStorage.getItem("auth.role") as any;
    const user = localStorage.getItem("auth.user");
    return { token, role, user: user ? JSON.parse(user) : null };
  });

  const login = async (email: string, password: string) => {
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    if (!res.ok) throw new Error("Login failed");
    const data = (await res.json()) as AuthLoginResponse;
    const user = data.company ?? data.member ?? null;
    localStorage.setItem("auth.token", data.token);
    localStorage.setItem("auth.role", data.role);
    localStorage.setItem("auth.user", JSON.stringify(user));
    // Fetch full profile immediately after login
    try {
      const profRes = await fetch("/api/profile", { headers: { Authorization: `Bearer ${data.token}` } });
      if (profRes.ok) {
        const prof = await profRes.json();
        const merged = { ...(user || {}), profile: prof.profile, companyProfile: prof.companyProfile };
        setState({ token: data.token, role: data.role, user: merged });
        localStorage.setItem("auth.user", JSON.stringify(merged));
        return;
      }
    } catch {}
    setState({ token: data.token, role: data.role, user });
  };

  const registerCompany = async (
    companyName: string,
    email: string,
    password: string,
    profile?: BrandProfile,
  ) => {
    const res = await fetch("/api/auth/register-company", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ companyName, email, password, profile }),
    });
    if (!res.ok) throw new Error("Register failed");
    const data = (await res.json()) as RegisterCompanyResponse;
    localStorage.setItem("auth.token", data.token);
    localStorage.setItem("auth.role", data.role);
    localStorage.setItem("auth.user", JSON.stringify(data.company));
    // Fetch full profile after registration
    try {
      const profRes = await fetch("/api/profile", { headers: { Authorization: `Bearer ${data.token}` } });
      if (profRes.ok) {
        const prof = await profRes.json();
        const merged = { ...(data.company || {}), profile: prof.profile };
        setState({ token: data.token, role: data.role, user: merged });
        localStorage.setItem("auth.user", JSON.stringify(merged));
        return;
      }
    } catch {}
    setState({ token: data.token, role: data.role, user: data.company });
  };

  const updateUser = (partial: any) => {
    setState((s) => {
      const next = { ...s, user: { ...(s.user || {}), ...partial } };
      localStorage.setItem("auth.user", JSON.stringify(next.user));
      return next;
    });
  };

  const logout = () => {
    localStorage.removeItem("auth.token");
    localStorage.removeItem("auth.role");
    localStorage.removeItem("auth.user");
    setState({ token: null, role: null, user: null });
  };

  const value = useMemo(
    () => ({ state, login, registerCompany, updateUser, logout }),
    [state],
  );
  return <AuthCtx.Provider value={value}>{children}</AuthCtx.Provider>;
}

export function useAuth() {
  return useContext(AuthCtx);
}
