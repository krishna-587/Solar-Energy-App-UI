export interface LoginRequest {
  username: string;
  password: string;
}

export interface SignupRequest {
  username: string;
  emailId: string;
  password: string;
}

export interface AuthResponse {
  accessToken: string;
  tokenType: string;
  expiresInMs: number;
  username: string;
  role: string;
}

export interface SignupResponse {
  id: number;
  username: string;
  emailId: string;
  role: string;
  message: string;
}

export interface User {
  id: number;
  username: string;
  emailId: string;
  role: string;
}
