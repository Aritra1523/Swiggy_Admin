"use client";

import { useAdminStore } from "@/store/restaurant";
import { useEffect } from "react";

const usePendingRestaurants = () => {
  const {
    pendingRestaurants,
    pendingLoading,
    pendingError,
    fetchPendingRestaurants,
  } = useAdminStore();

  useEffect(() => {
    fetchPendingRestaurants();
  }, [fetchPendingRestaurants]);

  return {
    restaurants: pendingRestaurants,
    loading: pendingLoading,
    error: pendingError,
    refetch: fetchPendingRestaurants,
  };
};

export default usePendingRestaurants;