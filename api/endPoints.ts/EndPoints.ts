export const endpoints = {
  signIn: "/auth/login",
  pendingRestarants: "/admin/restaurants/pending",
  approveRestaruntant: "/admin/restaurants/approved",

  updateRestaurantStatus: (id: string) => `/admin/update-restaurant/${id}`,
  pendingFoodList: "pending/foodlist",
  updateFoodStatus: (foodId: string) => `/food/${foodId}/status`,
  
  pendingDeliveryPartners: "/admin/delivery-partners/pending",
  approvedDeliveryPartners: "/admin/delivery-partners/approved",
  updateDeliveryPartnerStatus: (id: string) =>
    `/admin/update-delivery-partner/${id}`,
};
