import { getRole, isLoggedIn } from "../store/auth";

export const useAuth = () => {
  return {
    isAuthenticated: isLoggedIn(),
    role: getRole(),
  };
};