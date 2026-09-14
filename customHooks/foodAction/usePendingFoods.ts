import { useAdminStore } from "@/store/restaurant";
import { useEffect } from "react";

const usePendingFoods = () => {
  const {
    pendingFoods,
    pendingFoodLoading,
    pendingFoodError,
    fetchPendingFoods,
  } = useAdminStore();

  useEffect(() => {
  fetchPendingFoods();
}, [fetchPendingFoods]);

return {
    foods: pendingFoods,
    loading: pendingFoodLoading,
    error: pendingFoodError,
    refetch: fetchPendingFoods,
  };

};


export default usePendingFoods;
