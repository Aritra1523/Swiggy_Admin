import { FiXCircle } from "react-icons/fi";

interface DetailsModalProps {
  food: any;
  onClose: () => void;
  onApprove: (foodId: string) => void;
  onReject: (foodId: string) => void;
  isLoading: boolean;
}

export function DetailsModal({
  food,
  onClose,
  onApprove,
  onReject,
  isLoading,
}: DetailsModalProps) {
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
          <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">
            Food Details
          </h2>
          <button
            onClick={onClose}
            className="rounded-lg p-1 transition-colors hover:bg-gray-100"
          >
            <FiXCircle className="h-5 w-5 text-gray-500 sm:h-6 sm:w-6" />
          </button>
        </div>

        {food.image && (
          <div className="mb-3 overflow-hidden rounded-lg sm:mb-4">
            <img
              src={food.image}
              alt={food.itemName}
              className="h-48 w-full object-cover sm:h-64"
            />
          </div>
        )}

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
          <div>
            <p className="text-xs text-gray-500 sm:text-sm">Item Name</p>
            <p className="font-medium text-gray-900 text-sm sm:text-base">
              {food.itemName}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-500 sm:text-sm">Category</p>
            <p className="font-medium text-gray-900 text-sm sm:text-base">
              {food.category}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-500 sm:text-sm">Cuisine</p>
            <p className="font-medium text-gray-900 text-sm sm:text-base">
              {food.cuisine}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-500 sm:text-sm">Food Type</p>
            <p className="font-medium text-gray-900 text-sm sm:text-base">
              {food.foodType}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-500 sm:text-sm">Preparation Time</p>
            <p className="font-medium text-gray-900 text-sm sm:text-base">
              {food.preparationTime} minutes
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-500 sm:text-sm">GST</p>
            <p className="font-medium text-gray-900 text-sm sm:text-base">
              {food.gst}%
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-500 sm:text-sm">Discount Price</p>
            <p className="font-bold text-green-600 text-base sm:text-lg">
              ₹{food.discountPrice}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-500 sm:text-sm">Base Price</p>
            <p className="font-medium text-gray-400 line-through text-sm sm:text-base">
              ₹{food.basePrice}
            </p>
          </div>
          <div className="sm:col-span-2">
            <p className="text-xs text-gray-500 sm:text-sm">Description</p>
            <p className="mt-0.5 text-gray-700 text-sm sm:mt-1 sm:text-base">
              {food.description}
            </p>
          </div>
          <div className="sm:col-span-2">
            <p className="text-xs text-gray-500 sm:text-sm">Status Tags</p>
            <div className="mt-1 flex flex-wrap gap-1.5 sm:gap-2">
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] font-medium sm:px-3 sm:py-1 sm:text-xs ${
                  food.isVeg
                    ? "bg-green-50 text-green-700"
                    : "bg-red-50 text-red-700"
                }`}
              >
                {food.isVeg ? "Veg" : "Non-Veg"}
              </span>
              {food.isRecommended && (
                <span className="rounded-full bg-blue-50 px-2 py-0.5 text-[10px] font-medium text-blue-700 sm:px-3 sm:py-1 sm:text-xs">
                  Recommended
                </span>
              )}
              <span className="rounded-full bg-yellow-50 px-2 py-0.5 text-[10px] font-medium text-yellow-700 sm:px-3 sm:py-1 sm:text-xs">
                Pending
              </span>
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-col gap-2 sm:mt-6 sm:flex-row sm:gap-3">
          <button
            onClick={() => {
              onApprove(food._id);
              onClose();
            }}
            disabled={isLoading}
            className="w-full rounded-lg bg-green-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50 sm:flex-1 sm:text-base"
          >
            {isLoading ? "Approving..." : "Approve"}
          </button>
          <button
            onClick={() => {
              onReject(food._id);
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