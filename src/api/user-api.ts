import api from "../lib/api";
import type { ApiResponse } from "../models/api-response";
import type { PaginatedResponse } from "../models/pagination";
import type { User } from "../models/user";
import { buildUserQuery, type TUserFilter } from "../utils/user";

const UserApi = {
  // GET: list users with filters + pagination
  async getUsers(filters: TUserFilter) {
    const query = buildUserQuery(filters);
    try {
      const res = await api.get<PaginatedResponse<User>>(
        `/users/list?${query}`,
      );

      return res.data.data;
    } catch (error) {
      console.error("Error fetching users:", error);
      throw error;
    }
  },

  // DEMO GET ROLE: get roles for list roles
  async getRoles() {
    try {
      const res = await api.get<PaginatedResponse<User>>(`/roles/list`);

      return res.data.data;
    } catch (error) {
      console.error("Error fetching users:", error);
      throw error;
    }
  },

  // GET: user by id
  async getUserById(id: string) {
    try {
      const res = await api.get<ApiResponse<User>>(`/users/${id}`);
      return res.data.data;
    } catch (error) {
      console.error("Error fetching user:", error);
      throw error;
    }
  },

  // POST: create user
  async createUser(payload: Omit<User, "id" | "createdAt" | "updatedAt">) {
    try {
      const res = await api.post<ApiResponse<User>>(`/users/create`, payload);
      return res.data.data;
    } catch (error) {
      console.error("Error creating user:", error);
      throw error;
    }
  },

  // PUT: update user
  async updateUser(id: string, payload: Partial<User>) {
    try {
      const res = await api.put<ApiResponse<User>>(`/users/${id}`, payload);
      return res.data.data;
    } catch (error) {
      console.error("Error updating user:", error);
      throw error;
    }
  },

  // DELETE: remove user
  async deleteUser(id: string) {
    try {
      const res = await api.delete<ApiResponse<null>>(`/users/${id}`);
      return res.data;
    } catch (error) {
      console.error("Error deleting user:", error);
      throw error;
    }
  },
};

export default UserApi;
