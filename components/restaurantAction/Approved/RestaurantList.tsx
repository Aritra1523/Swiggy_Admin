"use client";

import React, { useState } from 'react';
import {Restaurant,RestaurantListProps} from "@/types/Restaurant/restaurant"
// interface Restaurant {
//   _id: string;
//   restaurantName: string;
//   ownerName: string;
//   email: string;
//   status: 'approved' | 'rejected' | 'pending' | 'review';
//   outletType?: string;
// }

// interface RestaurantListProps {
//   restaurants: Restaurant[];
//   actionLoadingIds: Record<string, boolean> | null;
//   onViewDetails: (id: string) => void;
// }

const RestaurantList: React.FC<RestaurantListProps> = ({
  restaurants,
  actionLoadingIds,
  onViewDetails,
}) => {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  if (restaurants.length === 0) {
    return (
      <div className="px-4 sm:px-6 py-8 text-center text-gray-500 text-sm sm:text-base">
        No restaurants found
      </div>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved':
        return 'bg-green-100 text-green-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-yellow-100 text-yellow-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved':
        return '✅';
      case 'rejected':
        return '❌';
      default:
        return '⏳';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'approved':
        return 'Approved';
      case 'rejected':
        return 'Rejected';
      default:
        return 'Pending';
    }
  };

  return (
    <div className="overflow-x-auto">
      {/* Desktop Table View - Hidden on mobile */}
      <table className="min-w-full divide-y divide-gray-200 hidden md:table">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
              Restaurant
            </th>
            <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
              Owner
            </th>
            <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
              Email
            </th>
            <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
              Status
            </th>
            <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
              Action
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 bg-white">
          {restaurants.map((restaurant) => {
            const isActing = !!actionLoadingIds?.[restaurant._id];
            
            return (
              <tr key={restaurant._id} className="hover:bg-gray-50 transition-colors">
                <td className="whitespace-nowrap px-4 sm:px-6 py-4">
                  <div className="flex items-center">
                    <div className="flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-orange-100 text-orange-600">
                      <span className="font-medium text-xs sm:text-sm">
                        {restaurant.restaurantName?.charAt(0) || "R"}
                      </span>
                    </div>
                    <div className="ml-3 sm:ml-4">
                      <div className="text-sm font-medium text-gray-900">
                        {restaurant.restaurantName}
                      </div>
                      <div className="text-xs text-gray-500">
                        {restaurant.outletType || 'Restaurant'}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="whitespace-nowrap px-4 sm:px-6 py-4">
                  <div className="text-sm text-gray-900">{restaurant.ownerName}</div>
                </td>
                <td className="whitespace-nowrap px-4 sm:px-6 py-4">
                  <div className="text-sm text-gray-900 truncate max-w-[150px]">
                    {restaurant.email}
                  </div>
                </td>
                <td className="whitespace-nowrap px-4 sm:px-6 py-4">
                  <span
                    className={`inline-flex rounded-full px-2 py-1 text-xs font-semibold ${getStatusColor(restaurant.status)}`}
                  >
                    {getStatusIcon(restaurant.status)} {getStatusLabel(restaurant.status)}
                  </span>
                </td>
                <td className="whitespace-nowrap px-4 sm:px-6 py-4">
                  <button
                    onClick={() => onViewDetails(restaurant._id)}
                    className="rounded bg-blue-500 px-3 py-1 text-xs font-medium text-white transition-colors hover:bg-blue-600 disabled:opacity-50"
                    disabled={isActing}
                  >
                    {isActing ? "Loading..." : "View Details"}
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {/* Mobile Card View - Visible only on mobile */}
      <div className="md:hidden divide-y divide-gray-200">
        {restaurants.map((restaurant) => {
          const isActing = !!actionLoadingIds?.[restaurant._id];
          const isExpanded = expandedId === restaurant._id;

          return (
            <div key={restaurant._id} className="p-4 hover:bg-gray-50 transition-colors">
              <div className="flex items-start justify-between">
                <div className="flex items-center flex-1 min-w-0">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-orange-100 text-orange-600">
                    <span className="font-medium">
                      {restaurant.restaurantName?.charAt(0) || "R"}
                    </span>
                  </div>
                  <div className="ml-3 flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <div className="text-sm font-medium text-gray-900 truncate">
                        {restaurant.restaurantName}
                      </div>
                      <span
                        className={`inline-flex flex-shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold ${getStatusColor(restaurant.status)}`}
                      >
                        {getStatusLabel(restaurant.status)}
                      </span>
                    </div>
                    <div className="text-xs text-gray-500 truncate">
                      {restaurant.ownerName}
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setExpandedId(isExpanded ? null : restaurant._id)}
                  className="ml-2 flex-shrink-0 p-1 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <svg
                    className={`h-5 w-5 text-gray-400 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
              </div>

              {/* Expanded details */}
              {isExpanded && (
                <div className="mt-3 pt-3 border-t border-gray-100 space-y-2">
                  <div className="flex justify-between">
                    <span className="text-xs text-gray-500">Email</span>
                    <span className="text-xs text-gray-900 truncate max-w-[180px]">
                      {restaurant.email}
                    </span>
                  </div>
                  {restaurant.outletType && (
                    <div className="flex justify-between">
                      <span className="text-xs text-gray-500">Type</span>
                      <span className="text-xs text-gray-900">
                        {restaurant.outletType}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between items-center pt-2">
                    <span className="text-xs text-gray-500">Status</span>
                    <span
                      className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-semibold ${getStatusColor(restaurant.status)}`}
                    >
                      {getStatusIcon(restaurant.status)} {getStatusLabel(restaurant.status)}
                    </span>
                  </div>
                  <button
                    onClick={() => onViewDetails(restaurant._id)}
                    className="w-full mt-2 rounded-lg bg-blue-500 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-600 disabled:opacity-50"
                    disabled={isActing}
                  >
                    {isActing ? "Loading..." : "View Details"}
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default RestaurantList;