export const endpoints={
    signIn:"/auth/login",
    pendingRestarants:"/admin/restaurants/pending",
    approveRestaruntant:"/admin/restaurants/approved",

    updateRestaurantStatus: (id: string) => `/admin/update-restaurant/${id}`,
    pendingFoodList:"pending/foodlist",
    approveFood: (foodId: string) =>
    `/food/${foodId}/approve`,
}