export interface DeliveryPartnerDocuments {
  licensePhoto?: string;
  idProof?: string;
  vehicleRC?: string;
}

export interface DeliveryPartnerContractSignatory {
  fullName: string;
  place: string;
}

export interface DeliveryPartnerContract {
  accepted: boolean;
  acceptedAt: string;
  contractVersion: string;
  reviewedSections: string[];
  signatory: DeliveryPartnerContractSignatory;
  declarationAccepted: boolean;
  ipAddress: string;
  deviceInfo: string;
}

export interface DeliveryPartner {
  _id: string;
  owner: string;

  fullName: string;
  email: string;
  phone: string;

  vehicleType: string;
  vehicleNumber: string;
  licenseNumber?: string;

  documents: DeliveryPartnerDocuments;
  contract: DeliveryPartnerContract;

  onboardingStep: number;
  isOnline: boolean;
  currentOrder?: string | null;

  status: "draft" | "documents_pending" | "review_pending" | "approved" | "rejected";
  rejectedReason?: string;
  approvedAt?: string;

  createdAt: string;
  updatedAt: string;
}

export interface DeliveryPartnerListResponse {
  success: boolean;
  count: number;
  data: DeliveryPartner[];
}