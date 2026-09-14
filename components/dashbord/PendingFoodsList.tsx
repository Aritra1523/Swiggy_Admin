import Link from "next/link";
import { Utensils, ChevronRight } from "lucide-react";
import { EmptyState } from "./EmptyState";
import { PendingFoodsListProps } from "@/types/Restaurant/restaurant";


export function PendingFoodsList({ foods }: PendingFoodsListProps) {
  return (
    <div className="flex-1 min-w-[200px]">
      <div className="flex items-center justify-between mb-3 sm:mb-4">
        <h3 className="text-xs sm:text-sm font-semibold text-gray-700 flex items-center gap-1.5 sm:gap-2">
          <Utensils className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-blue-500" />
          <span className="hidden xs:inline">Pending Food Items</span>
          <span className="xs:hidden">Food Items</span>
          <span className="ml-1 sm:ml-2 rounded-full bg-blue-100 px-1.5 sm:px-2 py-0.5 text-[10px] sm:text-xs font-medium text-blue-700">
            {foods.length}
          </span>
        </h3>
        {foods.length > 0 && (
          <Link
            href="/restaurants/pendingFoods"
            className="text-[10px] sm:text-xs font-medium text-blue-600 hover:text-blue-700 transition-colors flex items-center gap-0.5 sm:gap-1"
          >
            <span className="hidden xs:inline">View all</span>
            <span className="xs:hidden">All</span>
            <ChevronRight className="h-3 w-3" />
          </Link>
        )}
      </div>

      {foods.length === 0 ? (
        <EmptyState type="food items" icon={Utensils} />
      ) : (
        <div className="space-y-2 sm:space-y-3">
          {foods.slice(0, 5).map((food) => (
            <div
              key={food._id}
              className="group rounded-lg border border-gray-100 bg-white p-2.5 sm:p-3 transition-all duration-200 hover:shadow-md hover:border-gray-200"
            >
              <div className="flex items-center gap-2.5 sm:gap-3">
                <div className="flex h-8 w-8 sm:h-10 sm:w-10 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-100 to-blue-200 text-xs sm:text-sm font-semibold text-blue-700">
                  {food.itemName?.charAt(0).toUpperCase() || "F"}
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-xs sm:text-sm font-medium text-gray-900 truncate">
                    {food.itemName || "Unnamed Food"}
                  </h4>
                  <p className="text-[10px] sm:text-xs text-gray-500 truncate">
                    Restaurant: {food.restaurantName || "Unknown"}
                  </p>
                </div>
                <div className="flex-shrink-0">
                  <span className="inline-flex items-center rounded-full bg-yellow-50 px-1.5 sm:px-2 py-0.5 text-[8px] sm:text-xs font-medium text-yellow-700">
                    Pending
                  </span>
                </div>
              </div>
            </div>
          ))}
          {foods.length > 5 && (
            <div className="text-center text-[10px] sm:text-xs text-gray-400 pt-1 sm:pt-2">
              +{foods.length - 5} more food items
            </div>
          )}
        </div>
      )}
    </div>
  );
}