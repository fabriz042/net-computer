import axios from "axios";
import { getAnalyticsUserId } from "@/app/modules/analytics/services/analytics-user-id-storage";

const baseURL = process.env.NEXT_PUBLIC_API_URL;
if (!baseURL) throw new Error("Missing required env var: NEXT_PUBLIC_API_URL");

const api = axios.create({ baseURL, timeout: 15000, withCredentials: true, headers: { "Content-Type": "application/json", Accept: "application/json" } });

let csrfRequest: Promise<string> | null = null;
const getCsrfToken = (): Promise<string> => {
  if (!csrfRequest) {
    csrfRequest = axios.get<{ token: string }>(`${baseURL}/auth/csrf`, {
      withCredentials: true,
      params: { _: Date.now() },
    })
      .then((response) => response.data.token)
      .finally(() => { csrfRequest = null; });
  }
  return csrfRequest;
};

api.interceptors.request.use(async (config) => {
  const visitorId = getAnalyticsUserId();
  if (visitorId) config.headers["X-User-Id"] = visitorId;
  const method = config.method?.toLowerCase();
  if (method && !["get", "head", "options"].includes(method) && config.url !== "/events") {
    config.headers["X-XSRF-TOKEN"] = await getCsrfToken();
  }
  return config;
});
export default api;
