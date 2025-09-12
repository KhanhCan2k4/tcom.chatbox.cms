import { API_END_POINTS } from "../constants/end-points";
import api from "../lib/api";
import type { ApiResponse } from "../models/api-response";
import type { PaginatedResponse } from "../models/pagination";
import type { CreateUserDto, User } from "../models/user";
import { buildUserQuery, type TUserFilter } from "../utils/user";

const UserApi = {
  async getUsers(filters: TUserFilter) {
    const query = buildUserQuery(filters);
    try {
      const res = await api.get<PaginatedResponse<User>>(
        API_END_POINTS.USER.GET(query),
      );

      return res.data.data;
    } catch (error) {
      console.error("Error fetching users:", error);
      throw error;
    }
  },

  async getUserById(id: string) {
    try {
      const res = await api.get<ApiResponse<User>>(
        API_END_POINTS.USER.DETAIL(id),
      );
      return res.data;
    } catch (error) {
      console.error("Error fetching user:", error);
      throw error;
    }
  },

  async createUser(payload: CreateUserDto) {
    try {
      const res = await api.post<ApiResponse<User>>(
        API_END_POINTS.USER.CREATE,
        payload,
      );
      return res.data;
    } catch (error) {
      console.error("Error creating user:", error);
      throw error;
    }
  },

  async updateUser(payload: CreateUserDto) {
    try {
      const res = await api.put<ApiResponse<User>>(
        API_END_POINTS.USER.UPDATE,
        payload,
      );
      return res.data;
    } catch (error) {
      console.error("Error updating user:", error);
      throw error;
    }
  },

  async deleteUser(id: string) {
    try {
      const res = await api.delete<ApiResponse<null>>(
        API_END_POINTS.USER.DELETE(id),
      );
      return res.data;
    } catch (error) {
      console.error("Error deleting user:", error);
      throw error;
    }
  },
};

export default UserApi;
