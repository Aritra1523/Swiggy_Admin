import { FiXCircle } from "react-icons/fi";
import { Restaurant } from "@/types/Restaurant/restaurant";

interface RestaurantDetailsModalProps {
  restaurant: Restaurant;
  onClose: () => void;
  onApprove: (id: string) => void;
  onReject: (id: string) => void;
  isLoading: boolean;
}

export function RestaurantDetailsModal({
  restaurant,
  onClose,
  onApprove,
  onReject,
  isLoading,
}: RestaurantDetailsModalProps) {
  const slot = restaurant.openingClosing?.slots?.[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 sm:p-4"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white p-4 shadow-xl sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-3 flex items-start justify-between sm:mb-4">
          <div>
            <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">
              {restaurant.restaurantName}
            </h2>
            <p className="text-xs text-gray-500 sm:text-sm">
              {restaurant.outletType} · Step {restaurant.onboardingStep}/3
            </p>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1 transition-colors hover:bg-gray-100"
          >
            <FiXCircle className="h-5 w-5 text-gray-500 sm:h-6 sm:w-6" />
          </button>
        </div>

        {/* Owner & contact */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
          <div>
            <p className="text-xs text-gray-500 sm:text-sm">Owner</p>
            <p className="text-sm font-medium text-gray-900 sm:text-base">
              {restaurant.ownerName}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-500 sm:text-sm">Location</p>
            <p className="text-sm font-medium text-gray-900 sm:text-base">
              {restaurant.location}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-500 sm:text-sm">Email</p>
            <p className="text-sm font-medium text-gray-900 sm:text-base">
              {restaurant.email}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-500 sm:text-sm">Phone</p>
            <p className="text-sm font-medium text-gray-900 sm:text-base">
              {restaurant.phone}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-500 sm:text-sm">WhatsApp</p>
            <p className="text-sm font-medium text-gray-900 sm:text-base">
              {restaurant.whatsappNumber || "—"}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-500 sm:text-sm">Working hours</p>
            <p className="text-sm font-medium text-gray-900 sm:text-base">
              {slot ? `${slot.open} – ${slot.close}` : "—"}
            </p>
          </div>
          <div className="sm:col-span-2">
            <p className="text-xs text-gray-500 sm:text-sm">Working days</p>
            <p className="text-sm font-medium text-gray-900 sm:text-base">
              {restaurant.workingDays?.join(", ") || "—"}
            </p>
          </div>
        </div>

        {/* Business / legal documents */}
        <div className="mt-4 border-t pt-4 sm:mt-6 sm:pt-6">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-400 sm:text-sm">
            Business documents
          </p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
            <div>
              <p className="text-xs text-gray-500 sm:text-sm">PAN</p>
              <p className="text-sm font-medium text-gray-900 sm:text-base">
                {restaurant.panNumber || "—"}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500 sm:text-sm">GSTIN</p>
              <p className="text-sm font-medium text-gray-900 sm:text-base">
                {restaurant.gstin || "—"}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500 sm:text-sm">FSSAI number</p>
              <p className="text-sm font-medium text-gray-900 sm:text-base">
                {restaurant.fssaiNumber || "—"}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500 sm:text-sm">IFSC code</p>
              <p className="text-sm font-medium text-gray-900 sm:text-base">
                {restaurant.ifscCode || "—"}
              </p>
            </div>
            <div className="sm:col-span-2">
              <p className="text-xs text-gray-500 sm:text-sm">
                Bank account number
              </p>
              <p className="text-sm font-medium text-gray-900 sm:text-base">
                {restaurant.bankAccountNumber || "—"}
              </p>
            </div>
          </div>
        </div>

        {/* Partner contract */}
        {restaurant.contract && (
          <div className="mt-4 border-t pt-4 sm:mt-6 sm:pt-6">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-400 sm:text-sm">
              Partner contract
            </p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
              <div>
                <p className="text-xs text-gray-500 sm:text-sm">Signed by</p>
                <p className="text-sm font-medium text-gray-900 sm:text-base">
                  {restaurant.contract.signatory?.fullName || "—"} (
                  {restaurant.contract.signatory?.designation || "—"})
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500 sm:text-sm">Accepted</p>
                <p className="text-sm font-medium text-gray-900 sm:text-base">
                  {restaurant.contract.accepted ? "No" : "Yes"}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Status tags */}
        <div className="mt-4 border-t pt-4 sm:mt-6 sm:pt-6">
          <p className="text-xs text-gray-500 sm:text-sm">Status</p>
          <div className="mt-1 flex flex-wrap gap-1.5 sm:gap-2">
            <span className="rounded-full bg-yellow-50 px-2 py-0.5 text-[10px] font-medium text-yellow-700 sm:px-3 sm:py-1 sm:text-xs">
              {restaurant.status}
            </span>
            <span className="rounded-full bg-gray-100 px-2 py-0.5 text-[10px] font-medium text-gray-600 sm:px-3 sm:py-1 sm:text-xs">
              Applied {new Date(restaurant.createdAt).toLocaleDateString()}
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-4 flex flex-col gap-2 sm:mt-6 sm:flex-row sm:gap-3">
          <button
            onClick={() => {
              onApprove(restaurant._id);
              onClose();
            }}
            disabled={isLoading}
            className="w-full rounded-lg bg-green-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50 sm:flex-1 sm:text-base"
          >
            {isLoading ? "Approving..." : "✅"}
          </button>
          <button
            onClick={() => {
              onReject(restaurant._id);
              onClose();
            }}
            className="w-full rounded-lg border border-red-500 px-4 py-2.5 text-sm font-semibold text-red-500 transition-colors hover:bg-red-50 sm:flex-1 sm:text-base"
          >
            Reject
          </button>
        </div>
      </div>
    </div>
  );
}