import api from "../lib/api";

export async function loginApi(username: string, password: string) {
  const response = await api.post("/auth/login", {
    username,
    password,
  });
  return response.data;
}

export async function meApi() {
  const response = await api.get("/auth/me");
  return response.data;
}
