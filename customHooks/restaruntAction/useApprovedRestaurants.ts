"use client";

import { useAdminStore } from "@/store/restaurant";
import { useEffect } from "react";

const useApprovedRestaurants = () => {
  const {
    approvedRestaurants,
    approvedLoading,
    approvedError,
    fetchApprovedRestaurants,
  } = useAdminStore();

  useEffect(() => {
    fetchApprovedRestaurants();
  }, [fetchApprovedRestaurants]);

  return {
    restaurants: approvedRestaurants,
    loading: approvedLoading,
    error: approvedError,
    refetch: fetchApprovedRestaurants,
  };
};

export default useApprovedRestaurants;