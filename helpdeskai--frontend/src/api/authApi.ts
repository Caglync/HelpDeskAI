import { apiClient } from "./client";
import type { LoginRequest, LoginResponse } from "../types/auth";

export const authApi = {
  login: (data: LoginRequest) =>
    apiClient.post<LoginResponse>("/api/Auth/login", data),
};