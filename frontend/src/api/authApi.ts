import api from "./axios";

import type {
  RegisterRequest,
  LoginRequest,
  AuthResponse,
} from "../types/auth";

export const registerUser = async (
  data: RegisterRequest
) => {
  const response = await api.post(
    "/api/auth/register",
    data
  );

  return response.data;
};

export const loginUser = async (
  data: LoginRequest
): Promise<AuthResponse> => {
  const response = await api.post(
    "/api/auth/login",
    data
  );

  return response.data;
};