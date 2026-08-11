import { FiChevronDown, FiChevronLeft, FiChevronRight } from "react-icons/fi";

interface MobileViewProps {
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

export function MobileView({
  foods,
  viewMode,
  expandedId,
  onToggleExpand,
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
}: MobileViewProps) {
  if (viewMode === "table") {
    return (
      <div className="md:hidden">
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
          <div className="divide-y divide-gray-100">
            {foods.map((food) => {
              const isExpanded = expandedId === food._id;
              return (
                <div key={food._id} className="p-3">
                  <div
                    className="flex cursor-pointer items-start gap-3"
                    onClick={() => onToggleExpand(isExpanded ? null : food._id)}
                  >
                    {food.image ? (
                      <img
                        src={food.image}
                        alt={food.itemName}
                        className="h-12 w-12 flex-shrink-0 rounded-lg border border-gray-200 object-cover"
                      />
                    ) : (
                      <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg border border-gray-200 bg-gray-100 text-xl">
                        🍛
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0 flex-1">
                          <h3 className="truncate text-sm font-medium text-gray-900">
                            {food.itemName}
                          </h3>
                          <p className="truncate text-xs text-gray-500">
                            {food.category} • {food.cuisine}
                          </p>
                        </div>
                        <FiChevronDown
                          className={`h-5 w-5 flex-shrink-0 text-gray-400 transition-transform duration-200 ${
                            isExpanded ? "rotate-180" : ""
                          }`}
                        />
                      </div>
                      <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                        <span
                          className={`inline-flex rounded-full px-1.5 py-0.5 text-[10px] font-medium ${
                            food.isVeg
                              ? "bg-green-50 text-green-700"
                              : "bg-red-50 text-red-700"
                          }`}
                        >
                          {food.isVeg ? "Veg" : "Non-Veg"}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-yellow-50 px-1.5 py-0.5 text-[10px] font-medium text-yellow-700">
                          <span className="h-1 w-1 animate-pulse rounded-full bg-yellow-400" />
                          Pending
                        </span>
                        {food.isRecommended && (
                          <span className="inline-flex rounded-full bg-blue-50 px-1.5 py-0.5 text-[10px] font-medium text-blue-700">
                            ★
                          </span>
                        )}
                        <span className="font-semibold text-green-600 text-sm">
                          ₹{food.discountPrice}
                        </span>
                      </div>
                    </div>
                  </div>

                  {isExpanded && (
                    <div className="mt-3 space-y-2 border-t border-gray-100 pt-3">
                      <div className="grid grid-cols-2 gap-1.5 text-xs">
                        <div>
                          <p className="text-[10px] text-gray-500">
                            Description
                          </p>
                          <p className="text-gray-700 line-clamp-2">
                            {food.description}
                          </p>
                        </div>
                        <div>
                          <p className="text-[10px] text-gray-500">Prep Time</p>
                          <p className="text-gray-900">
                            {food.preparationTime}m
                          </p>
                        </div>
                        <div>
                          <p className="text-[10px] text-gray-500">
                            Base Price
                          </p>
                          <p className="text-gray-400 line-through">
                            ₹{food.basePrice}
                          </p>
                        </div>
                        <div>
                          <p className="text-[10px] text-gray-500">GST</p>
                          <p className="text-gray-900">{food.gst}%</p>
                        </div>
                      </div>

                      <div className="flex gap-2 pt-1">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onViewDetails(food);
                          }}
                          className="flex-1 rounded-lg bg-blue-50 px-3 py-2 text-xs font-medium text-blue-600 transition-colors hover:bg-blue-100"
                        >
                          View Details
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onApprove(food._id);
                          }}
                          disabled={loadingIds[food._id]}
                          className="flex-1 rounded-lg bg-green-600 px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-green-700 disabled:opacity-50"
                        >
                          {loadingIds[food._id] ? "..." : "Approve"}
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onReject(food._id);
                          }}
                          className="flex-1 rounded-lg bg-red-600 px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-red-700"
                        >
                          Reject
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {totalItems > 10 && (
            <div className="flex items-center justify-between border-t border-gray-100 bg-gray-50 px-3 py-2.5">
              <p className="text-xs text-gray-500">
                {startIndex + 1}-{endIndex} of {totalItems}
              </p>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => onPageChange(Math.max(currentPage - 1, 1))}
                  disabled={currentPage === 1}
                  className="rounded-lg border bg-white px-2.5 py-1 text-xs transition-colors hover:bg-gray-50 disabled:opacity-50"
                >
                  <FiChevronLeft className="h-3.5 w-3.5" />
                </button>
                <span className="text-xs text-gray-600">
                  {currentPage}/{totalPages}
                </span>
                <button
                  onClick={() => onPageChange(Math.min(currentPage + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className="rounded-lg border bg-white px-2.5 py-1 text-xs transition-colors hover:bg-gray-50 disabled:opacity-50"
                >
                  <FiChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Grid View
  return (
    <div className="md:hidden">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {foods.map((food) => (
          <div
            key={food._id}
            className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm"
          >
            <div className="relative h-32 w-full bg-gray-100">
              {food.image ? (
                <img
                  src={food.image}
                  alt={food.itemName}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-4xl">
                  🍛
                </div>
              )}
              <div className="absolute right-2 top-2 rounded-full bg-yellow-50 px-2 py-0.5 text-[10px] font-medium text-yellow-700 shadow-sm">
                <span className="mr-1 inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-yellow-400" />
                Pending
              </div>
            </div>

            <div className="p-3">
              <h3 className="truncate font-medium text-gray-900 text-sm">
                {food.itemName}
              </h3>
              <p className="truncate text-xs text-gray-500">
                {food.category} • {food.cuisine}
              </p>

              <div className="mt-2 flex flex-wrap items-center gap-1.5">
                <span
                  className={`inline-flex rounded-full px-1.5 py-0.5 text-[10px] font-medium ${
                    food.isVeg
                      ? "bg-green-50 text-green-700"
                      : "bg-red-50 text-red-700"
                  }`}
                >
                  {food.isVeg ? "Veg" : "Non-Veg"}
                </span>
                {food.isRecommended && (
                  <span className="inline-flex rounded-full bg-blue-50 px-1.5 py-0.5 text-[10px] font-medium text-blue-700">
                    ★
                  </span>
                )}
                <span className="font-semibold text-green-600 text-sm">
                  ₹{food.discountPrice}
                </span>
                {food.discountPrice < food.basePrice && (
                  <span className="text-xs text-gray-400 line-through">
                    ₹{food.basePrice}
                  </span>
                )}
              </div>

              <div className="mt-3 flex gap-1.5">
                <button
                  onClick={() => onViewDetails(food)}
                  className="flex-1 rounded-lg border border-gray-200 px-2 py-1.5 text-xs font-medium text-gray-600 transition-colors hover:bg-gray-50"
                >
                  Details
                </button>
                <button
                  onClick={() => onApprove(food._id)}
                  disabled={loadingIds[food._id]}
                  className="flex-1 rounded-lg bg-green-600 px-2 py-1.5 text-xs font-medium text-white transition-colors hover:bg-green-700 disabled:opacity-50"
                >
                  {loadingIds[food._id] ? "..." : "Approve"}
                </button>
                <button
                  onClick={() => onReject(food._id)}
                  className="flex-1 rounded-lg bg-red-600 px-2 py-1.5 text-xs font-medium text-white transition-colors hover:bg-red-700"
                >
                  Reject
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}