import axios from "axios";

const API_URL = "/ci3_final/ci3_project/api";

const api = axios.create({
  baseURL: API_URL,

  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

api.interceptors.request.use(
  (config) => {

    const token =
      localStorage.getItem("token");

    if (token) {
      config.headers.Authorization =
        `Bearer ${token}`;
    }

    return config;
  },

  (error) => {
    return Promise.reject(error);
  }
);

api.interceptors.response.use(

  (response) => response,

  (error) => {

    // Jika error 401 dan bukan dari endpoint login, maka logout
    if (
      error.response &&
      error.response.status === 401 &&
      !error.config.url.includes('/auth/login')
    ) {

      localStorage.removeItem("token");
      localStorage.removeItem("user");

      window.location.href = "/login";
    }

    return Promise.reject(error);
  }
);

export const authAPI = {

  login: (email, password) =>
    api.post("/auth/login", {
      email,
      password,
    }),

  logout: () =>
    api.post("/auth/logout"),

};

export const postsAPI = {

  getAll: () =>
    api.get("/post"),

  getById: (id) =>
    api.get(`/post/${id}`),

};

export default api;