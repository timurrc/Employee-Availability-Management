import axios, { AxiosError, type AxiosInstance, type InternalAxiosRequestConfig } from "axios";
import { ENV } from "@/constants/env";
import { useAuthStore } from "@/store/auth.store";

declare module "axios" {
  interface AxiosRequestConfig {
    skipAuth?: boolean;
    _retry?: boolean;
  }
}

const BASE_URL = ENV.API_URL;
const REFRESH_URL = "/auth/refresh";

const getToken = () => useAuthStore.getState().token;

export interface ApiError {
  status: number | null;
  message: string;
  fieldErrors?: Record<string, string[]>;
  data?: unknown;
}

interface ErrorBody {
  message?: string;
  errors?: Record<string, string[]>;
}

const toApiError = (error: AxiosError<ErrorBody>): ApiError => {
  if (axios.isCancel(error)) {
    return { status: null, message: "Запрос отменён" };
  }
  if (error.code === "ECONNABORTED") {
    return { status: null, message: "Сервер не ответил вовремя" };
  }
  if (!error.response) {
    return { status: null, message: "Нет соединения с сервером" };
  }

  const { status, data } = error.response;
  return {
    status,
    message: data?.message ?? error.message,
    fieldErrors: data?.errors,
    data,
  };
};

export const isApiError = (value: unknown): value is ApiError =>
  typeof value === "object" && value !== null && "status" in value && "message" in value;

export const api: AxiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: 15_000,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

api.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = getToken();
  if (token && !config.skipAuth) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

let refreshPromise: Promise<string> | null = null;

const refreshAccessToken = (): Promise<string> => {
  refreshPromise ??= axios
    .post<{ accessToken: string }>(REFRESH_URL, null, { baseURL: BASE_URL, withCredentials: true })
    .then(({ data }) => {
      useAuthStore.getState().setToken(data.accessToken);
      return data.accessToken;
    })
    .finally(() => {
      refreshPromise = null;
    });

  return refreshPromise;
};

const logout = () => useAuthStore.getState().logout();

api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError<ErrorBody>) => {
    const original = error.config;
    const canRefresh =
      error.response?.status === 401 && original && !original._retry && !original.skipAuth;

    if (canRefresh) {
      original._retry = true;
      try {
        const token = await refreshAccessToken();
        original.headers.Authorization = `Bearer ${token}`;
        return api(original);
      } catch {
        logout();
      }
    }

    return Promise.reject(toApiError(error));
  },
);
