export interface User {
  id: string;
  username: string;
  fullName: string;
  role: string;
}

export interface LoginResponse {
  success: boolean;
  message: string;
  data: {
    user: User;
    token: string;
  };
}

export interface LoginCredentials {
  username: string;
  password: string;
}