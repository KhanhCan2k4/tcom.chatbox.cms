import { API_END_POINTS } from "../constants/end-points";
import api from "../lib/api";

export async function getAllPermissions() {
  const response = await api.get(API_END_POINTS.PERMISSION.GET);
  return response.data;
}

export async function getPermissionByRole(role_id: string) {
  const response = await api.get(API_END_POINTS.PERMISSION.BY_ROLE(role_id));
  return response.data;
}
