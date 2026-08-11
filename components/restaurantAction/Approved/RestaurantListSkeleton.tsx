import React from 'react';

// Individual row skeleton for desktop
function RestaurantRowSkeleton() {
  return (
    <tr className="animate-pulse">
      <td className="whitespace-nowrap px-4 sm:px-6 py-4">
        <div className="flex items-center">
          <div className="h-8 w-8 sm:h-10 sm:w-10 rounded-full bg-gray-200" />
          <div className="ml-3 sm:ml-4">
            <div className="h-4 w-24 sm:w-32 bg-gray-200 rounded" />
            <div className="mt-1 h-3 w-16 sm:w-20 bg-gray-200 rounded" />
          </div>
        </div>
      </td>
      <td className="whitespace-nowrap px-4 sm:px-6 py-4">
        <div className="h-4 w-20 sm:w-24 bg-gray-200 rounded" />
      </td>
      <td className="whitespace-nowrap px-4 sm:px-6 py-4">
        <div className="h-4 w-24 sm:w-32 bg-gray-200 rounded" />
      </td>
      <td className="whitespace-nowrap px-4 sm:px-6 py-4">
        <div className="h-6 w-16 sm:w-20 bg-gray-200 rounded-full" />
      </td>
      <td className="whitespace-nowrap px-4 sm:px-6 py-4">
        <div className="h-8 w-20 sm:w-24 bg-gray-200 rounded" />
      </td>
    </tr>
  );
}

// Mobile card skeleton
function MobileCardSkeleton() {
  return (
    <div className="p-4 animate-pulse border-b border-gray-100">
      <div className="flex items-center justify-between">
        <div className="flex items-center flex-1">
          <div className="h-10 w-10 rounded-full bg-gray-200" />
          <div className="ml-3 flex-1">
            <div className="flex items-center gap-2">
              <div className="h-4 w-24 sm:w-32 bg-gray-200 rounded" />
              <div className="h-5 w-16 bg-gray-200 rounded-full" />
            </div>
            <div className="mt-1 h-3 w-20 bg-gray-200 rounded" />
          </div>
        </div>
        <div className="h-5 w-5 bg-gray-200 rounded" />
      </div>
    </div>
  );
}

export function RestaurantListSkeleton() {
  return (
    <div className="overflow-x-auto">
      {/* Desktop Table Skeleton - Hidden on mobile */}
      <div className="hidden md:block">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              {[1, 2, 3, 4, 5].map((i) => (
                <th key={i} className="px-4 sm:px-6 py-3">
                  <div className="h-3 w-16 sm:w-20 bg-gray-200 rounded animate-pulse" />
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <RestaurantRowSkeleton key={i} />
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Card Skeleton - Visible only on mobile */}
      <div className="md:hidden">
        {[1, 2, 3, 4].map((i) => (
          <MobileCardSkeleton key={i} />
        ))}
      </div>
    </div>
  );
}