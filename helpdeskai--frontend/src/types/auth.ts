export type LoginRequest = {
  email: string;
  password: string;
};

export type LoginResponse = {
  message: string;
  token: string;
  id: number;
  name: string;
  email: string;
  department: string;
  role: "User" | "Admin";
};