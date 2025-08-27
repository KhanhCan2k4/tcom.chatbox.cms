import axios from "axios";

const baseURL = import.meta.env.VITE_API_URL || "http://localhost:4000";

export type UserFilter = {
  page?: number;
  limit?: number;
  search?: string;
  roles?: string[];
  status?: string[];
};

export default async function getUsers(filters: UserFilter) {
  try {
    const res = await axios.get(`${baseURL}/user-manager`, {
      params: {
        _page: filters.page,
        _limit: filters.limit,
        search: filters.search,
        roles: filters.roles,
        status: filters.status,
      },
    });

    const total = 4;

    return {
      data: res.data,
      total,
      page: filters.page,
      limit: filters.limit,
    };
  } catch (error) {
    console.error("Error fetching users:", error);
    throw error;
  }
}
