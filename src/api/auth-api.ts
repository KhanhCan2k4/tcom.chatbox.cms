import api from "../lib/api";

export async function loginApi(email: string, password: string) {
  const response = await api.post("/auth/login", {
    email,
    password,
  });
  return response.data;
}

export async function meApi() {
  const response = await api.get("/auth/me");
  return response.data;
}
