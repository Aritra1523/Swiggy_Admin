"use client";

import useAdminLogin from "@/customHooks/auth/useAdminLogin";
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  Shield,
  AlertCircle,
  Utensils,
  Pizza,
  Beef,
} from "lucide-react";
import { useState } from "react";

export default function AdminLoginPage() {
  const { register, handleSubmit, errors, loading } = useAdminLogin();
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-orange-50 to-amber-50 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Decorative Food Icons */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-10 left-10 text-7xl animate-bounce">
          🍔
        </div>
        <div className="absolute bottom-10 right-10 text-8xl animate-pulse">
          🍕
        </div>
        <div className="absolute top-1/2 left-5 text-6xl animate-spin-slow">
          🌭
        </div>
        <div className="absolute bottom-1/3 right-5 text-7xl animate-bounce">
          🍟
        </div>
        <div className="absolute top-20 right-20 text-6xl animate-pulse">
          🌮
        </div>
        <div className="absolute bottom-20 left-20 text-7xl animate-spin-slow">
          🥤
        </div>
      </div>

      <div className="w-full max-w-md relative z-10">
        {/* Main Card */}
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-orange-100/50">
          {/* Header with Brand - Food Themed */}
          <div className="bg-gradient-to-r from-red-600 via-orange-600 to-amber-600 px-8 py-8 relative overflow-hidden">
            {/* Decorative food icons in header */}
            <div className="absolute top-0 right-0 opacity-10">
              <Pizza className="h-32 w-32 text-white" />
            </div>
            <div className="absolute bottom-0 left-0 opacity-10">
              <Beef className="h-24 w-24 text-white" />
            </div>

            <div className="text-center relative z-10">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm shadow-lg relative">
                <div className="absolute -top-2 -right-2 text-xl">🍔</div>
                <div className="absolute -bottom-2 -left-2 text-xl">🍕</div>
                <Utensils className="h-10 w-10 text-white" />
              </div>
              <h1 className="mt-3 text-3xl font-bold text-white tracking-tight flex items-center justify-center gap-2">
                <span>Hungrly</span>
                <span className="text-amber-200">Admin</span>
              </h1>
              <p className="mt-1 text-orange-100 text-sm font-medium flex items-center justify-center gap-2">
                <span>🍽️</span>
                Restaurant Management Panel
                <span>🍽️</span>
              </p>
            </div>
          </div>

          {/* Form Section */}
          <div className="px-8 py-6">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                  <span>Welcome Back!</span>
                  <span className="text-xl">👨‍🍳</span>
                </h2>
                <p className="text-sm text-gray-500 mt-0.5">
                  Manage your restaurant with ease
                </p>
              </div>
              <div className="text-3xl opacity-20">🍔</div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email Field */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5 flex items-center gap-2">
                  <Mail className="h-4 w-4 text-orange-500" />
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Mail className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    {...register("email")}
                    type="email"
                    placeholder="admin@restaurant.com"
                    className={`w-full pl-10 pr-4 py-2.5 border-2 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all text-orange-700 ${
                      errors.email
                        ? "border-red-500 focus:ring-red-500"
                        : "border-gray-200 hover:border-orange-300"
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
                  <label className="block text-sm font-medium text-gray-700 flex items-center gap-2">
                    <Lock className="h-4 w-4 text-orange-500" />
                    Password
                  </label>
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    {...register("password")}
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    className={`w-full pl-10 pr-12 py-2.5 border-2 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all text-orange-700 ${
                      errors.password
                        ? "border-red-500 focus:ring-red-500"
                        : "border-gray-200 hover:border-orange-300"
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-orange-400 hover:text-orange-600 transition-colors"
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

              {/* Login Button with Food Icon */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-red-600 via-orange-600 to-amber-600 text-white py-3 rounded-xl font-semibold hover:from-red-700 hover:via-orange-700 hover:to-amber-700 transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100 shadow-lg shadow-orange-500/30 hover:shadow-orange-500/40 flex items-center justify-center gap-2"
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
                  <>
                    <span>🍔</span>
                    Login to Dashboard
                    <span>🍕</span>
                  </>
                )}
              </button>

              {/* Security Badge with Food Theme */}
              <div className="flex items-center justify-between pt-2">
                <div className="flex items-center gap-1.5 text-xs text-gray-400">
                  <Shield className="h-3.5 w-3.5" />
                  <span>Secure &bull; Encrypted</span>
                </div>
                <div className="flex items-center gap-1 text-xs text-gray-400">
                  <span>🍽️</span>
                  <span>Food Admin</span>
                  <span>🍽️</span>
                </div>
              </div>
            </form>
          </div>
        </div>

        {/* Footer */}
        <p className="mt-6 text-center text-xs text-gray-400 flex items-center justify-center gap-2">
          <span>🍔</span>© 2026 Hungrly. All rights reserved.
          <span>🍕</span>
        </p>
      </div>

      {/* Add custom animation for spin-slow */}
      <style jsx>{`
        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
      `}</style>
    </div>
  );
}
