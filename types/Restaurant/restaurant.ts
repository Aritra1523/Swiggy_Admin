import { Food } from "../Food/food";
import { DeliveryPartner } from "../DeliveryPartner/deliveryPartner";
export interface OpeningClosingSlot {
  open: string;
  close: string;
  _id: string;
}

export interface OpeningClosing {
  sameForAllDays: boolean;
  slots: OpeningClosingSlot[];
}

export interface RestaurantContractSignatory {
  fullName: string;
  designation: string;
  place: string;
}

export interface RestaurantContract {
  signatory: RestaurantContractSignatory;
  accepted: boolean;
  acceptedAt: string;
  contractVersion: string;
  reviewedSections: string[];
  declarationAccepted: boolean;
  ipAddress: string;
  deviceInfo: string;
}

export interface PushSubscription {
  expirationTime: string | null;
}

export interface Restaurant {
  _id: string;

  owner: string;
  ownerName: string;

  restaurantName: string;
  location: string;

  email: string;
  phone: string;
  whatsappNumber: string;

  workingDays: string[];

  openingClosing: OpeningClosing;

  onboardingStep: number;

  isOpen: boolean;

  pushSubscription: PushSubscription;

  status: "review_pending" | "approved" | "rejected" | "suspended";

  contract: RestaurantContract;

  bankAccountNumber: string;
  fssaiNumber: string;
  gstin: string;
  ifscCode: string;
  outletType: string;
  panNumber: string;

  createdAt: string;
  updatedAt: string;

  __v: number;
}

export interface RestaurantListResponse {
  success: boolean;
  count: number;
  data: Restaurant[];
}

export interface AdminStore {
  pendingRestaurants: Restaurant[];
  approvedRestaurants: Restaurant[];

  pendingLoading: boolean;
  approvedLoading: boolean;

  pendingError: string | null;
  approvedError: string | null;

  // Foods
  pendingFoods: Food[];

  pendingFoodLoading: boolean;
  pendingFoodError: string | null;

  fetchPendingRestaurants: () => Promise<void>;
  fetchApprovedRestaurants: () => Promise<void>;
  fetchPendingFoods: () => Promise<void>;

  // new: tracks which restaurant _ids currently have an approve/reject request in flight
  actionLoadingIds: Record<string, boolean>;
  actionError: string | null;
  loading: boolean;
  error: null;
  admin: null;

  // new
  updateRestaurantStatus: (
    id: string,
    status: "approved" | "rejected" |"suspended",
    reason?: string,
  ) => Promise<void>;

  foodLoading: boolean;
  foodError: string | null;

  foodActionLoadingIds: Record<string, boolean>;
  foodActionError: string | null;

approveFood: (
  foodId: string,
  status: "approved" | "rejected" | "suspended",
  rejectedReason?: string
) => Promise<any>;
 // Delivery Partners
  pendingDeliveryPartners: DeliveryPartner[];
  approvedDeliveryPartners: DeliveryPartner[];

  pendingDeliveryLoading: boolean;
  approvedDeliveryLoading: boolean;

  pendingDeliveryError: string | null;
  approvedDeliveryError: string | null;

  deliveryActionLoadingIds: Record<string, boolean>;
  deliveryActionError: string | null;

  fetchPendingDeliveryPartners: () => Promise<void>;
  fetchApprovedDeliveryPartners: () => Promise<void>;

  updateDeliveryPartnerStatus: (
    id: string,
    status: "approved" | "rejected",
    reason?: string,
  ) => Promise<void>;}

export interface RestaurantListProps {
  restaurants: Restaurant[];
  actionLoadingIds: Record<string, boolean> | null;
  onViewDetails: (id: string) => void;
}

export interface StatusOption {
  value: string;
  label: string;
  icon: React.ReactNode;
  color?: string;
}

export interface FilterSectionProps {
  searchTerm: string;
  setSearchTerm: (value: string) => void;
  filterStatus: string;
  setFilterStatus: (value: string) => void;
  statusOptions: StatusOption[];
  onRefresh: () => void;
  loading?: boolean;
}

export interface StatsCardsProps {
  total: number;
  approved: number;
  pending: number;
}
export interface RestaurantDetailsModalProps {
  restaurant: Restaurant;
  onClose: () => void;
  onApprove: (id: string) => void;
  onReject: (id: string) => void;
  isLoading: boolean;
}

export interface PendingRestaurantsListProps {
  restaurants: any[];
}

export interface StatCardProps {
  label: string;
  value: number;
  loading: boolean;
  href: string;
  icon: React.ElementType;
  color: string;
}
 export interface PendingFoodsListProps {
  foods: any[];
}