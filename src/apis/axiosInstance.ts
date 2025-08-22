import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000", // backend URL
  withCredentials: true, // ✅ important for cookies (JWT in HttpOnly cookie)
});

export default api;
