"use client";

import React, { useState } from "react";
import useApprovedRestaurants from "@/customHooks/restaruntAction/useApprovedRestaurants";
import { useAdminStore } from "@/store/Store";
import { Restaurant } from "@/types/Restaurant/restaurant";
import StatsCards from "./StatsCards";
import FilterSection from "./FilterSection";
import RestaurantList from "./RestaurantList";
import { RestaurantListSkeleton } from "./RestaurantListSkeleton";
import RestaurantDetailsModal from "./RestaurantDetailsModal";

export default function ApprovedRestaurantsPage() {
  const { restaurants, loading, error, refetch } = useApprovedRestaurants();
  const actionLoadingIds = useAdminStore((s) => s.actionLoadingIds);

  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  // NEW: selected restaurant for the details modal
  const [selectedRestaurant, setSelectedRestaurant] = useState<Restaurant | null>(null);

  const statusOptions = [
    {
      value: "all",
      label: "All applications",
      icon: (
        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      ),
    },
    {
      value: "approved",
      label: "Approved",
      icon: (
        <svg className="h-4 w-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      color: "text-green-600",
    },
    // {
    //   value: "pending",
    //   label: "Pending",
    //   icon: (
    //     <svg className="h-4 w-4 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    //       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    //     </svg>
    //   ),
    //   color: "text-yellow-600",
    // },
  ];

  //  find the restaurant in already-fetched data and open the modal
  const handleViewDetails = (id: string) => {
    const found = restaurants.find((r) => r._id === id) || null;
    setSelectedRestaurant(found);
  };

  const handleCloseDetails = () => {
    setSelectedRestaurant(null);
  };

  // Filter restaurants
  const filteredRestaurants = restaurants.filter((restaurant) => {
    const matchesSearch =
      restaurant.restaurantName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      restaurant.ownerName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      restaurant.email?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = filterStatus === "all" || restaurant.status === filterStatus;

    return matchesSearch && matchesStatus;
  });

  // Stats
  const total = restaurants.length;
  const approved = restaurants.filter((r) => r.status === "approved").length;
  const pending = restaurants.filter((r) => r.status === "pending" || r.status === "review").length;

  if (error) {
    return (
      <div className="p-4 sm:p-8">
        <div className="rounded-lg border border-red-200 bg-red-50 p-4 sm:p-6 text-center">
          <p className="text-red-500 text-sm sm:text-base">{error}</p>
          <button
            onClick={refetch}
            className="mt-4 rounded-lg bg-orange-500 px-4 sm:px-5 py-2 text-sm sm:text-base text-white transition-colors hover:bg-orange-600"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-3 sm:p-4 md:p-6">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-4 sm:mb-6">
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
            Approved Restaurants applications
          </h1>
          <p className="text-xs sm:text-sm text-gray-600">
            Review and manage restaurant partner requests
          </p>
        </div>

        {/* Stats Cards */}
        <StatsCards total={total} approved={approved} pending={pending} loading={loading} />

        {/* Search and Filter */}
        <FilterSection
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          filterStatus={filterStatus}
          setFilterStatus={setFilterStatus}
          statusOptions={statusOptions}
          onRefresh={refetch}
          loading={loading}
        />

        {/* Table */}
        <div className="overflow-hidden rounded-lg bg-white shadow">
          {loading ? (
            <RestaurantListSkeleton />
          ) : (
            <RestaurantList
              restaurants={filteredRestaurants}
              actionLoadingIds={actionLoadingIds}
              onViewDetails={handleViewDetails}
            />
          )}
        </div>
      </div>

      {/* NEW: Details modal */}
      <RestaurantDetailsModal
        restaurant={selectedRestaurant}
        onClose={handleCloseDetails}
      />
    </div>
  );
}