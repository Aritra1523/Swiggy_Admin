export interface AdminLoginPayload {
  email: string;
  password: string;
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: "admin";
}

export interface AdminLoginResponse {
  status: boolean;
  message: string;
  data: AdminUser;
  accessToken: string;
  refreshToken: string;
}

export interface AdminAuthState {
  admin: AdminUser | null;
  accessToken: string | null;
  refreshToken: string | null;

  loading: boolean;
  error: string | null;

  loginAdmin: (
    data: AdminLoginPayload
  ) => Promise<void>;

  logoutAdmin: () => void;
}