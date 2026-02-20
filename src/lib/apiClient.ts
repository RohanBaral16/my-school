// write the central axios instance here
import axios from "axios";
import { store } from "./store"; // import your redux store

const api = axios.create({
  baseURL: "http://127.0.0.1:8000/", // Django backend URL
});

// Add a request interceptor to attach the access token
api.interceptors.request.use(
  (config) => {
    const state = store.getState();
    const token = state.user.access; // get access token from Redux

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

export default api;
