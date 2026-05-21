import axios from "axios";

const api = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 404) {
      return Promise.reject(new Error("Data not found"));
    }
    if (error.response?.status >= 500) {
      return Promise.reject(new Error("Server error, please try again"));
    }
    return Promise.reject(error);
  },
);

export default api;
