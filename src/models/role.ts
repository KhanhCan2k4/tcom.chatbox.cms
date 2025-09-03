export interface Role {
  id: string;
  createdAt: string;
  createdByUserId: string | null;
  updatedAt: string;
  updatedByUserId: string | null;
  deletedAt: string | null;
  name: string;
  code: string;
  status: number;
}
