// "use client";

// import useAdminLogin from "@/customHooks/auth/useAdminLogin";

// export default function AdminLoginPage() {
//   const { register, handleSubmit, errors, loading } = useAdminLogin();

//   return (
//     <div className="flex min-h-screen items-center justify-center bg-gray-50">
//       <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
//         {/* Logo */}

//         <div className="mb-8 text-center">
//           <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-orange-500 text-2xl font-bold text-white">
//             S
//           </div>

//           <h1 className="mt-4 text-2xl font-bold">Swiggy Admin</h1>

//           <p className="mt-1 text-sm text-gray-500">Login to Admin Panel</p>
//         </div>

//         <form onSubmit={handleSubmit} className="space-y-5">
//           {/* Email */}

//           <div>
//             <label className="mb-2 block text-sm font-medium">Email</label>

//             <input
//               {...register("email")}
//               type="email"
//               placeholder="admin@example.com"
//               className="w-full rounded-lg border px-4 py-3 outline-none focus:border-orange-500"
//             />

//             {errors.email && (
//               <p className="mt-1 text-sm text-red-500">
//                 {errors.email.message}
//               </p>
//             )}
//           </div>

//           {/* Password */}

//           <div>
//             <label className="mb-2 block text-sm font-medium">Password</label>

//             <input
//               {...register("password")}
//               type="password"
//               placeholder="••••••••"
//               className="w-full rounded-lg border px-4 py-3 outline-none focus:border-orange-500"
//             />

//             {errors.password && (
//               <p className="mt-1 text-sm text-red-500">
//                 {errors.password.message}
//               </p>
//             )}
//           </div>

//           {/* Button */}

//           <button
//             type="submit"
//             disabled={loading}
//             className="w-full rounded-lg bg-orange-500 py-3 font-semibold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-60"
//           >
//             {loading ? "Logging in..." : "Login"}
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// }


"use client";

import useAdminLogin from "@/customHooks/auth/useAdminLogin";
import { Eye, EyeOff, Mail, Lock, Shield, AlertCircle } from "lucide-react";
import { useState } from "react";

export default function AdminLoginPage() {
  const { register, handleSubmit, errors, loading } = useAdminLogin();
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-orange-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Main Card */}
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          {/* Header with Brand */}
          <div className="bg-gradient-to-r from-orange-500 to-orange-600 px-8 py-8">
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm text-2xl font-bold text-white shadow-lg">
                <Shield className="h-8 w-8" />
              </div>
              <h1 className="mt-3 text-2xl font-bold text-white tracking-tight">
                Swiggy Admin
              </h1>
              <p className="mt-1 text-orange-100 text-sm font-medium">
                Secure Admin Panel Access
              </p>
            </div>
          </div>

          {/* Form Section */}
          <div className="px-8 py-6">
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-gray-800">
                Welcome Back!
              </h2>
              <p className="text-sm text-gray-500 mt-0.5">
                Enter your credentials to continue
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email Field */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Mail className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    {...register("email")}
                    type="email"
                    placeholder="admin@example.com"
                    className={`w-full pl-10 pr-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all ${
                      errors.email
                        ? "border-red-500 focus:ring-red-500"
                        : "border-gray-300 hover:border-gray-400"
                    }`}
                  />
                </div>
                {errors.email && (
                  <p className="mt-1.5 text-sm text-red-500 flex items-center gap-1.5">
                    <AlertCircle className="h-4 w-4" />
                    {errors.email.message}
                  </p>
                )}
              </div>

              {/* Password Field */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-sm font-medium text-gray-700">
                    Password
                  </label>
                  <button
                    type="button"
                    className="text-xs text-orange-600 hover:text-orange-700 font-medium transition-colors hover:underline"
                  >
                    Forgot Password?
                  </button>
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    {...register("password")}
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    className={`w-full pl-10 pr-12 py-2.5 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all ${
                      errors.password
                        ? "border-red-500 focus:ring-red-500"
                        : "border-gray-300 hover:border-gray-400"
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    {showPassword ? (
                      <EyeOff className="h-5 w-5" />
                    ) : (
                      <Eye className="h-5 w-5" />
                    )}
                  </button>
                </div>
                {errors.password && (
                  <p className="mt-1.5 text-sm text-red-500 flex items-center gap-1.5">
                    <AlertCircle className="h-4 w-4" />
                    {errors.password.message}
                  </p>
                )}
              </div>

              {/* Login Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white py-3 rounded-lg font-semibold hover:from-orange-600 hover:to-orange-700 transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100 shadow-lg shadow-orange-500/25 hover:shadow-orange-500/35"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg
                      className="animate-spin h-5 w-5 text-white"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
                    </svg>
                    Logging in...
                  </span>
                ) : (
                  "Login to Dashboard"
                )}
              </button>

              {/* Security Badge */}
              <div className="flex items-center justify-center gap-2 pt-2">
                <div className="flex items-center gap-1.5 text-xs text-gray-400">
                  <Shield className="h-3.5 w-3.5" />
                  <span>Secure &bull; Encrypted Connection</span>
                </div>
              </div>
            </form>
          </div>
        </div>

        {/* Footer */}
        <p className="mt-6 text-center text-xs text-gray-400">
          © 2024 Swiggy. All rights reserved.
        </p>
      </div>
    </div>
  );
}