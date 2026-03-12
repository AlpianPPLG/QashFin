import { apiClient } from "@/lib/api";
import { User, AuthResponse, RegisterInput, LoginInput } from "@/types";

export const authService = {
  /**
   * Register a new user
   */
  register: async (data: RegisterInput): Promise<AuthResponse> => {
    return apiClient.post<AuthResponse>("/auth/register", data);
  },

  /**
   * Login user
   */
  login: async (credentials: LoginInput): Promise<AuthResponse> => {
    return apiClient.post<AuthResponse>("/auth/login", credentials);
  },

  /**
   * Get current user profile
   */
  getProfile: async (): Promise<User> => {
    return apiClient.get<User>("/auth/me");
  },

  /**
   * Update user profile
   */
  updateProfile: async (data: Partial<User>): Promise<User> => {
    return apiClient.patch<User>("/auth/profile", data);
  },

  /**
   * Change password
   */
  changePassword: async (data: {
    currentPassword: string;
    newPassword: string;
  }): Promise<void> => {
    return apiClient.post("/auth/change-password", data);
  },

  /**
   * Logout (client-side only, clears local storage)
   */
  logout: (): void => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("qashfin_token");
      localStorage.removeItem("qashfin_user");
    }
  },
};
