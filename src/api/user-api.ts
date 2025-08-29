import api from "../lib/api";
import { buildUserQuery, type TUserFilter } from "../utils/user";

export default async function getUsers(filters: TUserFilter) {
  const query = buildUserQuery(filters);
  try {
    const res = await api.get(`/user-manager?${query}`);

    const responseData = res.data;

    /*
     * DEMO: Using mock data with Totle,
     * and using page & size from filters for demon purposes
     * will be get from backend api later
     */
    return {
      data: responseData,
      total: 10,
      page: filters.page,
      size: filters.size,
    };
  } catch (error) {
    console.error("Error fetching users:", error);
    throw error;
  }
}
