"use client";

import { create } from "zustand";
import { setCookie, deleteCookie } from "cookies-next";


import {
  AdminAuthState,
  AdminLoginPayload,
  AdminLoginResponse,
} from "@/types/auth/auth";
import AxiosInstance from "@/api/bseUrl/Api";

export const useAdminAuthStore =
  create<AdminAuthState>((set) => ({

    admin: null,

    accessToken: null,
    refreshToken: null,

    loading: false,
    error: null,


    // =====================================
    // ADMIN LOGIN
    // =====================================

    loginAdmin: async (
      data: AdminLoginPayload,
    ) => {

      try {

        set({
          loading: true,
          error: null,
        });


        const response =
          await AxiosInstance.post<AdminLoginResponse>(
            "/auth/login",
            data,
          );


        const result = response.data;


        // =================================
        // CHECK ADMIN ROLE
        // =================================

        if (result.data.role !== "admin") {

          throw new Error(
            "Access denied. Admin account required.",
          );

        }


        // =================================
        // SAVE TOKENS
        // =================================

        setCookie(
          "token",
          result.accessToken,
          {
            maxAge: 60 * 15,
            path: "/",
          },
        );


        setCookie(
          "refresh-token",
          result.refreshToken,
          {
            maxAge: 60 * 60 * 24 * 7,
            path: "/",
          },
        );


        // =================================
        // SAVE ADMIN
        // =================================

        setCookie(
          "admin",
          JSON.stringify(result.data),
          {
            maxAge: 60 * 60 * 24 * 7,
            path: "/",
          },
        );


        set({
          admin: result.data,

          accessToken: result.accessToken,
          refreshToken: result.refreshToken,

          loading: false,
          error: null,
        });


      } catch (error: any) {

        set({
          loading: false,

          error:
            error.response?.data?.message ||
            error.message ||
            "Admin login failed",
        });

        throw error;

      }

    },


    // =====================================
    // LOGOUT
    // =====================================

    logoutAdmin: () => {

      deleteCookie("token");
      deleteCookie("refresh-token");
      deleteCookie("admin");

      set({
        admin: null,

        accessToken: null,
        refreshToken: null,

        loading: false,
        error: null,
      });

    },

  }));