export interface Food {
  _id: string;
  itemName: string;
  description: string;
  foodType: string;
  category: string;
  cuisine: string;
  basePrice: number;
  discountPrice: number;
  gst: number;
  preparationTime: number;
  isAvailable: boolean;
  isRecommended: boolean;
  isVeg: boolean;
  image?: string;
  approvalStatus: "pending" | "approved" | "rejected";
  createdAt?: string;
  updatedAt?: string;
}

export interface PendingFoodResponse {
  success: boolean;
  count: number;
  data: Food[];
}