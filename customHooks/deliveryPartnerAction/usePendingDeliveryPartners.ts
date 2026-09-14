"use client";

import { useAdminStore } from "@/store/restaurant";
import { useEffect } from "react";

const usePendingDeliveryPartners = () => {
  const {
    pendingDeliveryPartners,
    pendingDeliveryLoading,
    pendingDeliveryError,
    fetchPendingDeliveryPartners,
  } = useAdminStore();

  useEffect(() => {
    fetchPendingDeliveryPartners();
  }, [fetchPendingDeliveryPartners]);

  return {
    partners: pendingDeliveryPartners,
    loading: pendingDeliveryLoading,
    error: pendingDeliveryError,
    refetch: fetchPendingDeliveryPartners,
  };
};

export default usePendingDeliveryPartners;