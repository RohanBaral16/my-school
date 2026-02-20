"use client";
import api from "./apiClient";
import { useDispatch } from "react-redux";
import { setCredentials, logout } from "@/features/user/userSlice";
import { access } from "fs";

export const useAuth = () => {
  const dispatch = useDispatch();

  // LOGIN
  const loginUser = async (username: string, password: string) => {
    try {
      const response = await api.post("/login/", { username, password });
      const data = response.data;
      const userInfo = { username };

      console.log(data);

      dispatch(
        setCredentials({
          user: userInfo,
          access: data.access,
          refresh: data.refresh,
        }),
      );

      console.log("dispatched");

      localStorage.setItem("refresh", data.refresh);
      console.log("local storage set");
      console.log(localStorage.getItem("refresh"));
      return true;
    } catch (error: any) {
      console.error("Login failed:", error.response?.data);
      throw new Error(
        `Login failed: ${error.response?.data.detail || error.message}`,
      );
    }
  };

  const logoutUser = () => {
    dispatch(logout());
    localStorage.removeItem("refresh");
  };

  return { loginUser, logoutUser };
};
