"use client";

import { useEffect } from "react";
import { useAdminStore } from "@/store/restaurant";
import { Clock, CheckCircle, Utensils } from "lucide-react";
import { DashboardHeader } from "./DashboardHeader";
import { StatCard } from "./StatCard";
import { PendingListSkeleton } from "./PendingListSkeleton";
import { PendingRestaurantsList } from "./PendingRestaurantsList";
import { PendingFoodsList } from "./PendingFoodsList";


export default function DashboardPage() {
  const {
    pendingRestaurants,
    approvedRestaurants,
    pendingFoods,
    pendingLoading,
    approvedLoading,
    pendingFoodLoading,
    pendingError,
    fetchPendingRestaurants,
    fetchApprovedRestaurants,
    fetchPendingFoods,
  } = useAdminStore();

  useEffect(() => {
    fetchPendingRestaurants();
    fetchApprovedRestaurants();
    fetchPendingFoods();
  }, [fetchPendingRestaurants, fetchApprovedRestaurants, fetchPendingFoods]);

  const isLoading = pendingLoading || pendingFoodLoading;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 p-3 sm:p-4 md:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">
        <DashboardHeader />

        {/* Stats Grid */}
        <div className="mb-4 sm:mb-6 md:mb-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <StatCard
            label="Pending Restaurants"
            value={pendingRestaurants.length}
            loading={pendingLoading}
            href="/restaurants/pending"
            icon={Clock}
            color="bg-orange-500"
          />
          <StatCard
            label="Approved Restaurants"
            value={approvedRestaurants.length}
            loading={approvedLoading}
            href="/restaurants/approved"
            icon={CheckCircle}
            color="bg-green-500"
          />
          <StatCard
            label="Pending Food Items"
            value={pendingFoods.length}
            loading={pendingFoodLoading}
            href="/restaurants/pendingFoods"
            icon={Utensils}
            color="bg-blue-500"
          />
        </div>

        {/* Pending Items Section - Two Columns */}
        <div className="rounded-2xl bg-white p-4 sm:p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4 sm:mb-6">
            <div>
              <h2 className="text-base sm:text-lg font-semibold text-gray-900">
                Pending Items
              </h2>
              <p className="text-xs sm:text-sm text-gray-500">
                View pending restaurants and food items awaiting review
              </p>
            </div>
          </div>

          {pendingError && (
            <div className="mb-4 rounded-lg bg-red-50 p-3 sm:p-4 text-xs sm:text-sm text-red-600 border border-red-100">
              {pendingError}
            </div>
          )}

          {isLoading ? (
            <div className="flex flex-col gap-6 md:flex-row md:gap-6">
              <PendingListSkeleton title="Pending Restaurants" />
              <PendingListSkeleton title="Pending Food Items" />
            </div>
          ) : (
            <div className="flex flex-col gap-6 md:flex-row md:gap-6">
              <PendingRestaurantsList restaurants={pendingRestaurants} />
              <PendingFoodsList foods={pendingFoods} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}