"use client";

import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { User } from "../../types/User";

interface AuthState {
  currentUser: User | null;
}

const initialState: AuthState = {
  currentUser:
    typeof window !== "undefined"
      ? JSON.parse(localStorage.getItem("currentUser") || "null")
      : null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    signup: (state, action: PayloadAction<User>) => {
      const users = JSON.parse(localStorage.getItem("users") || "[]");
      users.push(action.payload);
      localStorage.setItem("users", JSON.stringify(users));

      state.currentUser = action.payload;
      localStorage.setItem("currentUser", JSON.stringify(action.payload));
    },

    login: (state, action: PayloadAction<{ email: string; password: string }>) => {
      const users = JSON.parse(localStorage.getItem("users") || "[]");

      const user = users.find(
        (u: User) =>
          u.email === action.payload.email &&
          u.password === action.payload.password
      );

      if (user) {
        state.currentUser = user;
        localStorage.setItem("currentUser", JSON.stringify(user));
      } else {
        throw new Error("Invalid Credentials");
      }
    },

    logout: (state) => {
      state.currentUser = null;
      localStorage.removeItem("currentUser");
    },
  },
});

export const { login, signup, logout } = authSlice.actions;
export default authSlice.reducer;
