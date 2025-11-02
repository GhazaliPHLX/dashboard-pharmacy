export interface LoginDTO {
  username: string;
  password: string;
}

export interface RegisterDTO {
  username: string;
  password: string;
  fullName: string;
  role?: string;
}

export interface AuthResponse {
  user: {
    id: string;
    username: string;
    fullName: string;
    role: string;
  };
  token: string;
}

export interface JWTPayload {
  userId: string;
  username: string;
  role: string;
}