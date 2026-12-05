import api from "@/app/modules/api.service";
import type { AdminUser, AdminUserCreateRequest, AdminUserUpdateRequest } from "../types/admin-user.type";

export const listAdminUsers = async (): Promise<AdminUser[]> => (await api.get<AdminUser[]>("/admin/users")).data;
export const createAdminUser = async (request: AdminUserCreateRequest): Promise<AdminUser> => (await api.post<AdminUser>("/admin/users", request)).data;
export const updateAdminUser = async (id: string, request: AdminUserUpdateRequest): Promise<AdminUser> => (await api.put<AdminUser>(`/admin/users/${id}`, request)).data;
export const deactivateAdminUser = async (id: string): Promise<void> => { await api.delete(`/admin/users/${id}`); };
