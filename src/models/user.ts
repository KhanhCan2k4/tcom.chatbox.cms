import type { Role } from "./role";

export type User = {
  id: string;
  email: string;
  fullname: string;
  status: number; // 1: active, 2: blocked
  role: Role;
};
