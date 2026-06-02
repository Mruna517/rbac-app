import api from "./axios";
import type { MessageResponse } from "../types/content";

export const getPublicContent =
  async (): Promise<MessageResponse> => {

    const response = await api.get(
      "/api/public"
    );

    return response.data;
  };

export const getUserContent =
  async (): Promise<MessageResponse> => {

    const response = await api.get(
      "/api/user"
    );

    return response.data;
  };

export const getAdminContent =
  async (): Promise<MessageResponse> => {

    const response = await api.get(
      "/api/admin"
    );

    return response.data;
  };