export interface AdminUser {
  id: string;
  name: string;
  email: string;
  roleCode: string;
  roleName: string;
  active: boolean;
  createdAt: string;
}

export interface AdminUserUpdateRequest {
  name: string;
  email: string;
  roleCode: string;
}

export interface AdminUserCreateRequest extends AdminUserUpdateRequest {
  password: string;
}
