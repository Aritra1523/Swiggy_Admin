"use client";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import Swal from "sweetalert2";
import { useRouter } from "next/navigation";




import { AdminLoginPayload } from "@/types/auth/auth";
import { adminLoginSchema } from "@/schema/loginSchema";
import { useAdminAuthStore } from "@/store/adminAuthStore";

const useAdminLogin = () => {

  const router = useRouter();

  const loginAdmin =
    useAdminAuthStore(
      (state) => state.loginAdmin,
    );

  const loading =
    useAdminAuthStore(
      (state) => state.loading,
    );


  const {
    register,
    handleSubmit,
    formState: {
      errors,
    },
  } = useForm<AdminLoginPayload>({
    resolver: yupResolver(
      adminLoginSchema,
    ),
  });


  const onSubmit = async (
    data: AdminLoginPayload,
  ) => {

    try {

      await loginAdmin(data);


      await Swal.fire({
        icon: "success",
        title: "Login successful",
        text: "Welcome to Admin Panel",
        timer: 1500,
        showConfirmButton: false,
      });


      router.push(
        "/restaurants/dashbord",
      );


    } catch (error: any) {

      Swal.fire({
        icon: "error",
        title: "Login Failed",
        text:
          error.response?.data?.message ||
          error.message ||
          "Invalid admin credentials",
      });

    }

  };


  return {

    register,

    handleSubmit:
      handleSubmit(onSubmit),

    errors,

    loading,

  };

};

export default useAdminLogin;