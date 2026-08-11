import { 
  FiEye, 
  FiCheckCircle, 
  FiXCircle, 
  FiChevronLeft, 
  FiChevronRight 
} from "react-icons/fi";

interface DesktopTableViewProps {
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

export function DesktopTableView({
  foods,
  onViewDetails,
  onApprove,
  onReject,
  loadingIds,
  startIndex,
  endIndex,
  totalItems,
  currentPage,
  totalPages,
  onPageChange,
  itemsPerPage,
}: DesktopTableViewProps) {
  return (
    <div className="hidden overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm md:block">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-3 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 sm:px-4 sm:py-3.5">
                Food Item
              </th>
              <th className="px-3 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 sm:px-4 sm:py-3.5">
                Category
              </th>
              <th className="px-3 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 sm:px-4 sm:py-3.5">
                Cuisine
              </th>
              <th className="px-3 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 sm:px-4 sm:py-3.5">
                Type
              </th>
              <th className="px-3 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 sm:px-4 sm:py-3.5">
                Price
              </th>
              <th className="px-3 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 sm:px-4 sm:py-3.5">
                Prep Time
              </th>
              <th className="px-3 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 sm:px-4 sm:py-3.5">
                Status
              </th>
              <th className="px-3 py-3 text-right text-xs font-medium uppercase tracking-wider text-gray-500 sm:px-4 sm:py-3.5">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {foods.map((food) => (
              <tr key={food._id} className="transition-colors hover:bg-gray-50">
                <td className="px-3 py-3 sm:px-4 sm:py-4">
                  <div className="flex items-center gap-2 sm:gap-3">
                    {food.image ? (
                      <img
                        src={food.image}
                        alt={food.itemName}
                        className="h-10 w-10 rounded-lg border border-gray-200 object-cover sm:h-12 sm:w-12"
                      />
                    ) : (
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 bg-gray-100 text-xl sm:h-12 sm:w-12 sm:text-2xl">
                        🍛
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-gray-900 max-w-[100px] sm:max-w-[200px]">
                        {food.itemName}
                      </p>
                      <p className="truncate text-xs text-gray-500 sm:text-sm max-w-[100px] sm:max-w-[200px]">
                        {food.description}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="whitespace-nowrap px-3 py-3 sm:px-4 sm:py-4">
                  <span className="inline-flex rounded-full bg-blue-50 px-2 py-0.5 text-[10px] font-medium text-blue-700 sm:px-2.5 sm:py-1 sm:text-xs">
                    {food.category}
                  </span>
                </td>
                <td className="whitespace-nowrap px-3 py-3 text-xs text-gray-600 sm:px-4 sm:py-4 sm:text-sm">
                  {food.cuisine}
                </td>
                <td className="whitespace-nowrap px-3 py-3 sm:px-4 sm:py-4">
                  <span
                    className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-medium sm:px-2.5 sm:py-1 sm:text-xs ${
                      food.isVeg
                        ? "bg-green-50 text-green-700"
                        : "bg-red-50 text-red-700"
                    }`}
                  >
                    {food.isVeg ? "Veg" : "Non-Veg"}
                  </span>
                  {food.isRecommended && (
                    <span className="ml-1 inline-flex rounded-full bg-blue-50 px-1.5 py-0.5 text-[10px] font-medium text-blue-700 sm:px-2.5 sm:py-1 sm:text-xs">
                      ★
                    </span>
                  )}
                </td>
                <td className="whitespace-nowrap px-3 py-3 sm:px-4 sm:py-4">
                  <div>
                    <span className="font-semibold text-gray-900 text-sm sm:text-base">
                      ₹{food.discountPrice}
                    </span>
                    {food.discountPrice < food.basePrice && (
                      <span className="ml-1 text-xs text-gray-400 line-through sm:ml-2 sm:text-sm">
                        ₹{food.basePrice}
                      </span>
                    )}
                    <div className="text-[10px] text-gray-500 sm:text-xs">
                      GST {food.gst}%
                    </div>
                  </div>
                </td>
                <td className="whitespace-nowrap px-3 py-3 text-xs text-gray-600 sm:px-4 sm:py-4 sm:text-sm">
                  {food.preparationTime}m
                </td>
                <td className="whitespace-nowrap px-3 py-3 sm:px-4 sm:py-4">
                  <span className="inline-flex items-center gap-1 rounded-full bg-yellow-50 px-2 py-0.5 text-[10px] font-medium text-yellow-700 sm:px-3 sm:py-1 sm:text-xs">
                    <span className="h-1 w-1 animate-pulse rounded-full bg-yellow-400 sm:h-1.5 sm:w-1.5" />
                    Pending
                  </span>
                </td>
                <td className="whitespace-nowrap px-3 py-3 text-right sm:px-4 sm:py-4">
                  <div className="flex items-center justify-end gap-1">
                    <button
                      onClick={() => onViewDetails(food)}
                      className="rounded-lg p-1.5 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600 sm:p-2"
                      title="View Details"
                    >
                      <FiEye className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    </button>
                    <button
                      onClick={() => onApprove(food._id)}
                      disabled={loadingIds[food._id]}
                      className="rounded-lg bg-green-50 p-1.5 text-green-600 transition-colors hover:bg-green-100 disabled:cursor-not-allowed disabled:opacity-50 sm:p-2"
                      title="Approve"
                    >
                      {loadingIds[food._id] ? (
                        <div className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-green-600 border-t-transparent sm:h-4 sm:w-4" />
                      ) : (
                        <FiCheckCircle className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                      )}
                    </button>
                    <button
                      onClick={() => onReject(food._id)}
                      className="rounded-lg bg-red-50 p-1.5 text-red-600 transition-colors hover:bg-red-100 sm:p-2"
                      title="Reject"
                    >
                      <FiXCircle className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {totalItems > itemsPerPage && (
        <div className="flex flex-col items-center justify-between gap-2 border-t bg-gray-50 px-3 py-3 sm:flex-row sm:gap-0 sm:px-4 sm:py-3">
          <p className="text-xs text-gray-500 sm:text-sm">
            Showing {startIndex + 1} to {endIndex} of {totalItems} items
          </p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => onPageChange(Math.max(currentPage - 1, 1))}
              disabled={currentPage === 1}
              className="rounded-lg border bg-white px-2.5 py-1 text-xs transition-colors hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50 sm:px-3 sm:py-1.5 sm:text-sm"
            >
              <FiChevronLeft className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </button>
            <span className="text-xs text-gray-600 sm:text-sm">
              Page {currentPage} of {totalPages}
            </span>
            <button
              onClick={() => onPageChange(Math.min(currentPage + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="rounded-lg border bg-white px-2.5 py-1 text-xs transition-colors hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50 sm:px-3 sm:py-1.5 sm:text-sm"
            >
              <FiChevronRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}