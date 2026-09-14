"use client";

import { useAdminStore } from "@/store/restaurant";
import { useEffect } from "react";

const useApprovedDeliveryPartners = () => {
  const {
    approvedDeliveryPartners,
    approvedDeliveryLoading,
    approvedDeliveryError,
    fetchApprovedDeliveryPartners,
  } = useAdminStore();

  useEffect(() => {
    fetchApprovedDeliveryPartners();
  }, [fetchApprovedDeliveryPartners]);

  return {
    partners: approvedDeliveryPartners,
    loading: approvedDeliveryLoading,
    error: approvedDeliveryError,
    refetch: fetchApprovedDeliveryPartners,
  };
};

export default useApprovedDeliveryPartners;