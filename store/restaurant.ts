// import { create } from "zustand";

// import {
//   RestaurantListResponse,
//   AdminStore,
// } from "@/types/Restaurant/restaurant";
// import { PendingFoodResponse } from "@/types/Food/food";

// import axiosInstance from "@/api/bseUrl/Api";
// import { endpoints } from "@/api/endPoints.ts/EndPoints";

// export const useAdminStore = create<AdminStore>((set, get) => ({
//   pendingRestaurants: [],
//   approvedRestaurants: [],

//   pendingLoading: false,
//   approvedLoading: false,

//   pendingError: null,
//   approvedError: null,

//   // FOODS
//   pendingFoods: [],

//   pendingFoodLoading: false,
//   pendingFoodError: null,
//   // per-restaurant id -> true while an approve/reject call is in flight
//   actionLoadingIds: {},
//   actionError: null,

//   //AdminLogin
//   admin: null,
//   accessToken: null,
//   refreshToken: null,

//   loading: false,
//   error: null,

//   foodLoading: false,
//   foodError: null,

//   foodActionLoadingIds: {},
//   foodActionError: null,

//   // GET PENDING RESTAURANTS

//   fetchPendingRestaurants: async () => {
//     try {
//       set({
//         pendingLoading: true,
//         pendingError: null,
//       });

//       const response = await axiosInstance.get<RestaurantListResponse>(
//         endpoints.pendingRestarants,
//       );

//       set({
//         pendingRestaurants: response.data.data,
//         pendingLoading: false,
//       });
//     } catch (error: any) {
//       set({
//         pendingLoading: false,
//         pendingError:
//           error.response?.data?.message ||
//           "Failed to fetch pending restaurants",
//       });
//     }
//   },

//   // GET APPROVED RESTAURANTS

//   fetchApprovedRestaurants: async () => {
//     try {
//       set({
//         approvedLoading: true,
//         approvedError: null,
//       });

//       const response = await axiosInstance.get<RestaurantListResponse>(
//         endpoints.approveRestaruntant,
//       );

//       set({
//         approvedRestaurants: response.data.data,
//         approvedLoading: false,
//       });
//     } catch (error: any) {
//       set({
//         approvedLoading: false,
//         approvedError:
//           error.response?.data?.message ||
//           "Failed to fetch approved restaurants",
//       });
//     }
//   },

//   //update Restaurant(Approved or Reject)
//   updateRestaurantStatus: async (
//     id: string,
//     status: "approved" | "rejected" | "suspended",
//     reason?: string,
//   ) => {
//     // Start loading for this particular restaurant
//     set((state) => ({
//       actionLoadingIds: {
//         ...state.actionLoadingIds,
//         [id]: true,
//       },
//       actionError: null,
//     }));

//     try {
//       // Build request body
//       const body =
//         status === "rejected"
//           ? {
//               status,
//               reason: reason?.trim(),
//             }
//           : {
//               status,
//             };

//       // PUT /admin/update-restaurant/:id
//       const response = await axiosInstance.put(
//         endpoints.updateRestaurantStatus(id),
//         body,
//       );

//       // console.log("Restaurant status response:", response.data);

//       // Remove restaurant from pending list
//       set((state) => ({
//         pendingRestaurants: state.pendingRestaurants.filter(
//           (restaurant) => restaurant._id !== id,
//         ),
//       }));

//       // If approved, refresh approved restaurants
//       if (status === "approved") {
//         await get().fetchApprovedRestaurants();
//       }

//       return response.data;
//     } catch (error: any) {
//       const message =
//         error.response?.data?.message || `Failed to ${status} restaurant`;

//       set({
//         actionError: message,
//       });

//       throw error;
//     } finally {
//       // Remove loading state for this restaurant
//       set((state) => {
//         const next = {
//           ...state.actionLoadingIds,
//         };

//         delete next[id];

//         return {
//           actionLoadingIds: next,
//         };
//       });
//     }
//   },

//   // PENDING FOODS
//   fetchPendingFoods: async () => {
//     try {
//       set({
//         pendingFoodLoading: true,
//         pendingFoodError: null,
//       });

//       const response =
//         await axiosInstance.get<PendingFoodResponse>("/pending/foodlist");

//       console.log("PENDING FOOD RESPONSE:", response.data);

//       set({
//         pendingFoods: response.data.data,
//         pendingFoodLoading: false,
//       });
//     } catch (error: any) {
//       console.log(
//         "PENDING FOOD ERROR:",
//         error.response?.status,
//         error.response?.data,
//       );

//       set({
//         pendingFoodLoading: false,
//         pendingFoodError:
//           error.response?.data?.message || "Failed to fetch pending foods",
//       });
//     }
//   },

//   //Approve Food

//  approveFood: async (
//   foodId: string,
//   status: "approved" | "rejected" | "suspended",
//   rejectedReason?: string
// ) => {
//   set((state) => ({
//     foodActionLoadingIds: {
//       ...state.foodActionLoadingIds,
//       [foodId]: true,
//     },
//     foodActionError: null,
//   }));

//   try {
//     const response = await axiosInstance.patch(
//       endpoints.updateFoodStatus(foodId),
//       {
//         status,
//         rejectedReason,
//       }
//     );

//     console.log("Response:", response.data);

//     // Remove from pending foods
//     set((state) => ({
//       pendingFoods: state.pendingFoods.filter(
//         (food) => food._id !== foodId
//       ),
//     }));

//     return response.data;
//   } catch (error: any) {
//     const message =
//       error.response?.data?.message ||
//       "Failed to update food status";

//     set({
//       foodActionError: message,
//     });

//     throw error;
//   } finally {
//     set((state) => {
//       const next = {
//         ...state.foodActionLoadingIds,
//       };

//       delete next[foodId];

//       return {
//         foodActionLoadingIds: next,
//       };
//     });
//   }
// },


// }));

import { create } from "zustand";

import {
  RestaurantListResponse,
  AdminStore,
} from "@/types/Restaurant/restaurant";
import { PendingFoodResponse } from "@/types/Food/food";

import axiosInstance from "@/api/bseUrl/Api";
import { endpoints } from "@/api/endPoints.ts/EndPoints";

export const useAdminStore = create<AdminStore>((set, get) => ({
  pendingRestaurants: [],
  approvedRestaurants: [],

  pendingLoading: false,
  approvedLoading: false,

  pendingError: null,
  approvedError: null,

  // FOODS
  pendingFoods: [],

  pendingFoodLoading: false,
  pendingFoodError: null,
  // per-restaurant id -> true while an approve/reject call is in flight
  actionLoadingIds: {},
  actionError: null,

  //AdminLogin
  admin: null,
  accessToken: null,
  refreshToken: null,

  loading: false,
  error: null,

  foodLoading: false,
  foodError: null,

  foodActionLoadingIds: {},
  foodActionError: null,

  // DELIVERY PARTNERS
  pendingDeliveryPartners: [],
  approvedDeliveryPartners: [],

  pendingDeliveryLoading: false,
  approvedDeliveryLoading: false,

  pendingDeliveryError: null,
  approvedDeliveryError: null,

  deliveryActionLoadingIds: {},
  deliveryActionError: null,

  // GET PENDING RESTAURANTS

  fetchPendingRestaurants: async () => {
    try {
      set({
        pendingLoading: true,
        pendingError: null,
      });

      const response = await axiosInstance.get<RestaurantListResponse>(
        endpoints.pendingRestarants,
      );

      set({
        pendingRestaurants: response.data.data,
        pendingLoading: false,
      });
    } catch (error: any) {
      set({
        pendingLoading: false,
        pendingError:
          error.response?.data?.message ||
          "Failed to fetch pending restaurants",
      });
    }
  },

  // GET APPROVED RESTAURANTS

  fetchApprovedRestaurants: async () => {
    try {
      set({
        approvedLoading: true,
        approvedError: null,
      });

      const response = await axiosInstance.get<RestaurantListResponse>(
        endpoints.approveRestaruntant,
      );

      set({
        approvedRestaurants: response.data.data,
        approvedLoading: false,
      });
    } catch (error: any) {
      set({
        approvedLoading: false,
        approvedError:
          error.response?.data?.message ||
          "Failed to fetch approved restaurants",
      });
    }
  },

  //update Restaurant(Approved or Reject)
  updateRestaurantStatus: async (
    id: string,
    status: "approved" | "rejected" | "suspended",
    reason?: string,
  ) => {
    // Start loading for this particular restaurant
    set((state) => ({
      actionLoadingIds: {
        ...state.actionLoadingIds,
        [id]: true,
      },
      actionError: null,
    }));

    try {
      // Build request body
      const body =
        status === "rejected"
          ? {
              status,
              reason: reason?.trim(),
            }
          : {
              status,
            };

      // PUT /admin/update-restaurant/:id
      const response = await axiosInstance.put(
        endpoints.updateRestaurantStatus(id),
        body,
      );

      // console.log("Restaurant status response:", response.data);

      // Remove restaurant from pending list
      set((state) => ({
        pendingRestaurants: state.pendingRestaurants.filter(
          (restaurant) => restaurant._id !== id,
        ),
      }));

      // If approved, refresh approved restaurants
      if (status === "approved") {
        await get().fetchApprovedRestaurants();
      }

      return response.data;
    } catch (error: any) {
      const message =
        error.response?.data?.message || `Failed to ${status} restaurant`;

      set({
        actionError: message,
      });

      throw error;
    } finally {
      // Remove loading state for this restaurant
      set((state) => {
        const next = {
          ...state.actionLoadingIds,
        };

        delete next[id];

        return {
          actionLoadingIds: next,
        };
      });
    }
  },

  // PENDING FOODS
  fetchPendingFoods: async () => {
    try {
      set({
        pendingFoodLoading: true,
        pendingFoodError: null,
      });

      const response =
        await axiosInstance.get<PendingFoodResponse>("/pending/foodlist");

      console.log("PENDING FOOD RESPONSE:", response.data);

      set({
        pendingFoods: response.data.data,
        pendingFoodLoading: false,
      });
    } catch (error: any) {
      console.log(
        "PENDING FOOD ERROR:",
        error.response?.status,
        error.response?.data,
      );

      set({
        pendingFoodLoading: false,
        pendingFoodError:
          error.response?.data?.message || "Failed to fetch pending foods",
      });
    }
  },

  //Approve Food

 approveFood: async (
  foodId: string,
  status: "approved" | "rejected" | "suspended",
  rejectedReason?: string
) => {
  set((state) => ({
    foodActionLoadingIds: {
      ...state.foodActionLoadingIds,
      [foodId]: true,
    },
    foodActionError: null,
  }));

  try {
    const response = await axiosInstance.patch(
      endpoints.updateFoodStatus(foodId),
      {
        status,
        rejectedReason,
      }
    );

    console.log("Response:", response.data);

    // Remove from pending foods
    set((state) => ({
      pendingFoods: state.pendingFoods.filter(
        (food) => food._id !== foodId
      ),
    }));

    return response.data;
  } catch (error: any) {
    const message =
      error.response?.data?.message ||
      "Failed to update food status";

    set({
      foodActionError: message,
    });

    throw error;
  } finally {
    set((state) => {
      const next = {
        ...state.foodActionLoadingIds,
      };

      delete next[foodId];

      return {
        foodActionLoadingIds: next,
      };
    });
  }
},

  // GET PENDING DELIVERY PARTNERS

  fetchPendingDeliveryPartners: async () => {
    try {
      set({
        pendingDeliveryLoading: true,
        pendingDeliveryError: null,
      });

      const response = await axiosInstance.get(
        endpoints.pendingDeliveryPartners,
      );

      set({
        pendingDeliveryPartners: response.data.data,
        pendingDeliveryLoading: false,
      });
    } catch (error: any) {
      set({
        pendingDeliveryLoading: false,
        pendingDeliveryError:
          error.response?.data?.message ||
          "Failed to fetch pending delivery partners",
      });
    }
  },

  // GET APPROVED DELIVERY PARTNERS

  fetchApprovedDeliveryPartners: async () => {
    try {
      set({
        approvedDeliveryLoading: true,
        approvedDeliveryError: null,
      });

      const response = await axiosInstance.get(
        endpoints.approvedDeliveryPartners,
      );

      set({
        approvedDeliveryPartners: response.data.data,
        approvedDeliveryLoading: false,
      });
    } catch (error: any) {
      set({
        approvedDeliveryLoading: false,
        approvedDeliveryError:
          error.response?.data?.message ||
          "Failed to fetch approved delivery partners",
      });
    }
  },

  // APPROVE / REJECT DELIVERY PARTNER

  updateDeliveryPartnerStatus: async (
    id: string,
    status: "approved" | "rejected",
    reason?: string,
  ) => {
    set((state) => ({
      deliveryActionLoadingIds: {
        ...state.deliveryActionLoadingIds,
        [id]: true,
      },
      deliveryActionError: null,
    }));

    try {
      const body =
        status === "rejected" ? { status, reason: reason?.trim() } : { status };

      const response = await axiosInstance.put(
        endpoints.updateDeliveryPartnerStatus(id),
        body,
      );

      set((state) => ({
        pendingDeliveryPartners: state.pendingDeliveryPartners.filter(
          (partner) => partner._id !== id,
        ),
      }));

      if (status === "approved") {
        await get().fetchApprovedDeliveryPartners();
      }

      return response.data;
    } catch (error: any) {
      const message =
        error.response?.data?.message || `Failed to ${status} delivery partner`;

      set({
        deliveryActionError: message,
      });

      throw error;
    } finally {
      set((state) => {
        const next = {
          ...state.deliveryActionLoadingIds,
        };

        delete next[id];

        return {
          deliveryActionLoadingIds: next,
        };
      });
    }
  },
}));