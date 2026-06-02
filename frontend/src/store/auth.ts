import type { Role } from "../types/auth";

export const saveAuth = (token: string, role: Role) => {
  localStorage.setItem("token", token);
  localStorage.setItem("role", role);
};

export const getToken = () => {
  return localStorage.getItem("token");
};

export const getRole = (): Role | null => {
  return localStorage.getItem("role") as Role | null;
};

export const isLoggedIn = () => {
  return !!getToken();
};

export const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("role");
};