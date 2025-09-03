import { API_END_POINTS } from "../constants/end-points";
import api from "../lib/api";

export type TPermission = {
  id: string;
  name: string;
};

export type TRole = {
  id: string;
  name: string;
  code: string;
  permissions: string[];
};

export type TRolePayload = {
  name: string;
  code: string;
  permissions: string[];
};

export async function getAllRole(page = 1, size = 10) {
  const response = await api.get(API_END_POINTS.ROLE.GET, {
    params: { page, size },
  });

  return {
    roles: response?.data?.data?.data,
    page: response?.data?.data?.page,
    size: response?.data?.data?.size,
    total: response?.data?.data?.total,
    totalPage: response?.data?.data?.totalPage,
  };
}

export async function createRole(payload: TRolePayload) {
  return api.post(API_END_POINTS.ROLE.CREATE, payload);
}

export async function updateRole(id: string, payload: TRolePayload) {
  return api.put(`${API_END_POINTS.ROLE.UPDATE(id)}`, payload);
}

export async function deleteRole(id: string) {
  const response = await api.delete(`${API_END_POINTS.ROLE.DELETE(id)}`);
  return response.data;
}
