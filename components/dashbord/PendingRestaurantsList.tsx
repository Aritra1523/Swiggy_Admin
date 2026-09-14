import Link from "next/link";
import { Store, ChevronRight } from "lucide-react";
import { EmptyState } from "./EmptyState";
import {PendingRestaurantsListProps} from "@/types/Restaurant/restaurant"


export function PendingRestaurantsList({ restaurants }: PendingRestaurantsListProps) {
  return (
    <div className="flex-1 min-w-[200px]">
      <div className="flex items-center justify-between mb-3 sm:mb-4">
        <h3 className="text-xs sm:text-sm font-semibold text-gray-700 flex items-center gap-1.5 sm:gap-2">
          <Store className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-orange-500" />
          <span className="hidden xs:inline">Pending Restaurants</span>
          <span className="xs:hidden">Restaurants</span>
          <span className="ml-1 sm:ml-2 rounded-full bg-orange-100 px-1.5 sm:px-2 py-0.5 text-[10px] sm:text-xs font-medium text-orange-700">
            {restaurants.length}
          </span>
        </h3>
        {restaurants.length > 0 && (
          <Link
            href="/restaurants/pending"
            className="text-[10px] sm:text-xs font-medium text-orange-600 hover:text-orange-700 transition-colors flex items-center gap-0.5 sm:gap-1"
          >
            <span className="hidden xs:inline">View all</span>
            <span className="xs:hidden">All</span>
            <ChevronRight className="h-3 w-3" />
          </Link>
        )}
      </div>

      {restaurants.length === 0 ? (
        <EmptyState type="restaurants" icon={Store} />
      ) : (
        <div className="space-y-2 sm:space-y-3">
          {restaurants.slice(0, 5).map((restaurant) => (
            <div
              key={restaurant._id}
              className="group rounded-lg border border-gray-100 bg-white p-2.5 sm:p-3 transition-all duration-200 hover:shadow-md hover:border-gray-200"
            >
              <div className="flex items-center gap-2.5 sm:gap-3">
                <div className="flex h-8 w-8 sm:h-10 sm:w-10 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-orange-100 to-orange-200 text-xs sm:text-sm font-semibold text-orange-700">
                  {restaurant.restaurantName?.charAt(0).toUpperCase() || "R"}
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-xs sm:text-sm font-medium text-gray-900 truncate">
                    {restaurant.restaurantName || "Unnamed Restaurant"}
                  </h4>
                  <p className="text-[10px] sm:text-xs text-gray-500 truncate">
                    Owner: {restaurant.ownerName || "Unknown"}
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
          {restaurants.length > 5 && (
            <div className="text-center text-[10px] sm:text-xs text-gray-400 pt-1 sm:pt-2">
              +{restaurants.length - 5} more restaurants
            </div>
          )}
        </div>
      )}
    </div>
  );
}