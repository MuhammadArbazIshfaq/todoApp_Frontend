import api from "./axiosInstance";

export const login = async (email: string, password: string) => {
  const res = await api.post("/login", { email, password });
  return res.data;
};

export const signup = async (email: string, password: string, name: string) => {
  const res = await api.post("/signup", { email, password, name });
  return res.data;
};

export const logout = async () => {
  const res = await api.delete("/logout");
  return res.data;
};

export const checkAuthApi = async () => {
  const res = await api.get("/me");
  return res.data;
};
