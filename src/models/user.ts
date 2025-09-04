import type { Role } from "./role";

export type User = {
  id: string;
  email: string;
  fullname: string;
  password: string;
  status: number; // 1: active, 0: blocked
  role: Role;
};
