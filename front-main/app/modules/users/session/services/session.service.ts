import { isAxiosError } from "axios";
import api from "@/app/modules/api.service";

export interface SessionUser { id: string; name: string; email: string; roleCode: string }

const SESSION_HINT_KEY = "netcomp_has_session";
let sessionRequest: Promise<SessionUser> | null = null;

const hasSessionHint = (): boolean => {
  if (typeof window === "undefined") return false;
  return localStorage.getItem(SESSION_HINT_KEY) === "true";
};

const setSessionHint = (active: boolean): void => {
  if (active) localStorage.setItem(SESSION_HINT_KEY, "true");
  else localStorage.removeItem(SESSION_HINT_KEY);
};

export const getSession = async (): Promise<SessionUser> => {
  if (!hasSessionHint()) throw new Error("No active session");
  if (!sessionRequest) {
    sessionRequest = api.get<SessionUser>("/auth/me")
      .then((response) => response.data)
      .catch((error: unknown) => {
        if (isAxiosError(error) && error.response?.status === 401) setSessionHint(false);
        throw error;
      })
      .finally(() => { sessionRequest = null; });
  }
  return sessionRequest;
};

export const login = async (email: string, password: string): Promise<SessionUser> => {
  const response = await api.post<SessionUser>("/auth/login", { email, password });
  setSessionHint(true);
  return response.data;
};

export const register = async (name: string, email: string, password: string): Promise<SessionUser> => {
  const response = await api.post<SessionUser>("/auth/register", { name, email, password });
  setSessionHint(true);
  return response.data;
};

export const logout = async (): Promise<void> => {
  await api.post("/auth/logout");
  setSessionHint(false);
};
