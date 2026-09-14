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

export interface DesktopTableViewProps {
  foods: any[];
  onViewDetails: (food: any) => void;
  onApprove: (foodId: string) => void;
  onReject: (foodId: string) => void;
  loadingIds: Record<string, boolean>;
  startIndex: number;
  endIndex: number;
  totalItems: number;
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  itemsPerPage: number;
}

export interface DetailsModalProps {
  food: any;
  onClose: () => void;
  onApprove: (foodId: string) => void;
  onReject: (foodId: string) => void;
  isLoading: boolean;
}
export interface EmptyStateProps {
  searchTerm: string;
  filterCategory: string;
  onClearFilters: () => void;
}
export interface MobileViewProps {
  foods: any[];
  viewMode: "table" | "grid";
  expandedId: string | null;
  onToggleExpand: (id: string | null) => void;
  onViewDetails: (food: any) => void;
  onApprove: (foodId: string) => void;
  onReject: (foodId: string) => void;
  loadingIds: Record<string, boolean>;
  startIndex: number;
  endIndex: number;
  totalItems: number;
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}