import { create } from "zustand";
import api from "../utils/api";

const useAuthStore = create((set) => ({
  user: JSON.parse(localStorage.getItem("user")) || {
    id: "1",
    username: "admin",
    email: "admin@example.com",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=admin",
    role: "admin",
  },
  token: localStorage.getItem("token") || null,

  login: async (email, password) => {
    const res = await api.post("/login", { email, password });
    const { user, token } = res.data;
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(user));
    set({ user, token });
    return user;
  },

  register: async (username, email, password) => {
    const res = await api.post("/register", { username, email, password });
    const { user, token } = res.data;
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(user));
    set({ user, token });
    return user;
  },

  logout: () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    set({ user: null, token: null });
  },

  updateUser: (user) => {
    localStorage.setItem("user", JSON.stringify(user));
    set({ user });
  },
}));

export default useAuthStore;
