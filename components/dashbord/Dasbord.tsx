// "use client";

// import { useEffect } from "react";
// import Link from "next/link";
// import { useAdminStore } from "@/store/Store";
// import {
//   Utensils,
//   Clock,
//   CheckCircle,
//   XCircle,
//   Eye,
//   ChevronRight,
//   Loader2,
//   Store,
// } from "lucide-react";

// function StatCard({
//   label,
//   value,
//   loading,
//   href,
//   icon: Icon,
//   color,
// }: {
//   label: string;
//   value: number;
//   loading: boolean;
//   href: string;
//   icon: React.ElementType;
//   color: string;
// }) {
//   return (
//     <Link
//       href={href}
//       className="group relative overflow-hidden rounded-2xl border border-gray-100 bg-white p-4 sm:p-6 shadow-sm transition-all duration-300 hover:shadow-lg hover:border-gray-200 hover:-translate-y-0.5"
//     >
//       <div className="flex items-start justify-between">
//         <div className="space-y-1 sm:space-y-2">
//           <p className="text-xs sm:text-sm font-medium text-gray-500">{label}</p>
//           <p className="text-2xl sm:text-3xl font-bold text-gray-900">
//             {loading ? "…" : value}
//           </p>
//         </div>
//         <div className={`rounded-xl p-2 sm:p-3 ${color}`}>
//           <Icon className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
//         </div>
//       </div>
//       <div className="mt-3 sm:mt-4 flex items-center text-xs font-medium text-gray-400 group-hover:text-orange-600 transition-colors">
//         <span>View details</span>
//         <ChevronRight className="ml-1 h-3 w-3 transition-transform group-hover:translate-x-1" />
//       </div>
//       <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r from-orange-500 to-orange-600 transition-all duration-300 group-hover:w-full" />
//     </Link>
//   );
// }

// // Skeleton component for loading state
// function PendingListSkeleton({ title }: { title: string }) {
//   return (
//     <div className="flex-1 min-w-[200px]">
//       <div className="flex items-center justify-between mb-4">
//         <h3 className="text-sm font-semibold text-gray-700">{title}</h3>
//         <div className="h-4 w-16 bg-gray-200 rounded animate-pulse" />
//       </div>
//       <div className="space-y-3">
//         {[1, 2, 3].map((i) => (
//           <div
//             key={i}
//             className="rounded-lg border border-gray-100 bg-white p-3 animate-pulse"
//           >
//             <div className="flex items-center gap-3">
//               <div className="h-10 w-10 rounded-full bg-gray-200 flex-shrink-0" />
//               <div className="flex-1 space-y-2">
//                 <div className="h-4 w-24 sm:w-32 bg-gray-200 rounded" />
//                 <div className="h-3 w-28 sm:w-40 bg-gray-200 rounded" />
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// // Empty state component
// function EmptyState({ 
//   type, 
//   icon: Icon 
// }: { 
//   type: string; 
//   icon: React.ElementType;
// }) {
//   return (
//     <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-200 bg-gray-50 p-4 sm:p-6">
//       <Icon className="h-6 w-6 sm:h-8 sm:w-8 text-gray-300" />
//       <p className="mt-2 text-xs sm:text-sm font-medium text-gray-500">
//         No pending {type}
//       </p>
//       <p className="text-[10px] sm:text-xs text-gray-400 text-center">
//         All {type} have been reviewed
//       </p>
//     </div>
//   );
// }

// export default function DashboardPage() {
//   const {
//     pendingRestaurants,
//     approvedRestaurants,
//     pendingFoods,
//     pendingLoading,
//     approvedLoading,
//     pendingFoodLoading,
//     pendingError,
//     fetchPendingRestaurants,
//     fetchApprovedRestaurants,
//     fetchPendingFoods,
//   } = useAdminStore();

//   useEffect(() => {
//     fetchPendingRestaurants();
//     fetchApprovedRestaurants();
//     fetchPendingFoods();
//   }, [fetchPendingRestaurants, fetchApprovedRestaurants, fetchPendingFoods]);

//   const isLoading = pendingLoading || pendingFoodLoading;

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 p-3 sm:p-4 md:p-6 lg:p-8">
//       <div className="mx-auto max-w-7xl">
//         {/* Header */}
//         <div className="mb-4 sm:mb-6 md:mb-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
//           <div>
//             <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
//               Dashboard
//             </h1>
//             <p className="mt-1 text-xs sm:text-sm text-gray-500">
//               Overview of your restaurant management system
//             </p>
//           </div>
//           <div className="flex items-center gap-2 sm:gap-3 text-xs sm:text-sm text-gray-500">
//             <span className="flex items-center gap-1">
//               <span className="inline-block h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-green-500 animate-pulse" />
//               Live
//             </span>
//             <span>•</span>
//             <span className="hidden xs:inline">
//               {new Date().toLocaleDateString("en-US", {
//                 weekday: "short",
//                 year: "numeric",
//                 month: "short",
//                 day: "numeric",
//               })}
//             </span>
//             <span className="xs:hidden">
//               {new Date().toLocaleDateString("en-US", {
//                 month: "short",
//                 day: "numeric",
//               })}
//             </span>
//           </div>
//         </div>

//         {/* Stats Grid */}
//         <div className="mb-4 sm:mb-6 md:mb-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
//           <StatCard
//             label="Pending Restaurants"
//             value={pendingRestaurants.length}
//             loading={pendingLoading}
//             href="/restaurant/pending"
//             icon={Clock}
//             color="bg-orange-500"
//           />
//           <StatCard
//             label="Approved Restaurants"
//             value={approvedRestaurants.length}
//             loading={approvedLoading}
//             href="/restaurant/approved"
//             icon={CheckCircle}
//             color="bg-green-500"
//           />
//           <StatCard
//             label="Pending Food Items"
//             value={pendingFoods.length}
//             loading={pendingFoodLoading}
//             href="/restaurants/pendingFoods"
//             icon={Utensils}
//             color="bg-blue-500"
//           />
//         </div>

//         {/* Pending Items Section - Two Columns */}
//         <div className="rounded-2xl bg-white p-4 sm:p-6 shadow-sm border border-gray-100">
//           <div className="flex items-center justify-between mb-4 sm:mb-6">
//             <div>
//               <h2 className="text-base sm:text-lg font-semibold text-gray-900">
//                 Pending Items
//               </h2>
//               <p className="text-xs sm:text-sm text-gray-500">
//                 View pending restaurants and food items awaiting review
//               </p>
//             </div>
//           </div>

//           {pendingError && (
//             <div className="mb-4 rounded-lg bg-red-50 p-3 sm:p-4 text-xs sm:text-sm text-red-600 border border-red-100">
//               {pendingError}
//             </div>
//           )}

//           {isLoading ? (
//             // Loading skeletons in two columns
//             <div className="flex flex-col gap-6 md:flex-row md:gap-6">
//               <PendingListSkeleton title="Pending Restaurants" />
//               <PendingListSkeleton title="Pending Food Items" />
//             </div>
//           ) : (
//             // Two column grid for pending items
//             <div className="flex flex-col gap-6 md:flex-row md:gap-6">
//               {/* Pending Restaurants Column */}
//               <div className="flex-1 min-w-[200px]">
//                 <div className="flex items-center justify-between mb-3 sm:mb-4">
//                   <h3 className="text-xs sm:text-sm font-semibold text-gray-700 flex items-center gap-1.5 sm:gap-2">
//                     <Store className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-orange-500" />
//                     <span className="hidden xs:inline">Pending Restaurants</span>
//                     <span className="xs:hidden">Restaurants</span>
//                     <span className="ml-1 sm:ml-2 rounded-full bg-orange-100 px-1.5 sm:px-2 py-0.5 text-[10px] sm:text-xs font-medium text-orange-700">
//                       {pendingRestaurants.length}
//                     </span>
//                   </h3>
//                   {pendingRestaurants.length > 0 && (
//                     <Link
//                       href="/restaurant/pending"
//                       className="text-[10px] sm:text-xs font-medium text-orange-600 hover:text-orange-700 transition-colors flex items-center gap-0.5 sm:gap-1"
//                     >
//                       <span className="hidden xs:inline">View all</span>
//                       <span className="xs:hidden">All</span>
//                       <ChevronRight className="h-3 w-3" />
//                     </Link>
//                   )}
//                 </div>

//                 {pendingRestaurants.length === 0 ? (
//                   <EmptyState type="restaurants" icon={Store} />
//                 ) : (
//                   <div className="space-y-2 sm:space-y-3">
//                     {pendingRestaurants.slice(0, 5).map((restaurant) => (
//                       <div
//                         key={restaurant._id}
//                         className="group rounded-lg border border-gray-100 bg-white p-2.5 sm:p-3 transition-all duration-200 hover:shadow-md hover:border-gray-200"
//                       >
//                         <div className="flex items-center gap-2.5 sm:gap-3">
//                           <div className="flex h-8 w-8 sm:h-10 sm:w-10 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-orange-100 to-orange-200 text-xs sm:text-sm font-semibold text-orange-700">
//                             {restaurant.restaurantName?.charAt(0).toUpperCase() || "R"}
//                           </div>
//                           <div className="flex-1 min-w-0">
//                             <h4 className="text-xs sm:text-sm font-medium text-gray-900 truncate">
//                               {restaurant.restaurantName || "Unnamed Restaurant"}
//                             </h4>
//                             <p className="text-[10px] sm:text-xs text-gray-500 truncate">
//                               Owner: {restaurant.ownerName || "Unknown"}
//                             </p>
//                           </div>
//                           <div className="flex-shrink-0">
//                             <span className="inline-flex items-center rounded-full bg-yellow-50 px-1.5 sm:px-2 py-0.5 text-[8px] sm:text-xs font-medium text-yellow-700">
//                               Pending
//                             </span>
//                           </div>
//                         </div>
//                       </div>
//                     ))}
//                     {pendingRestaurants.length > 5 && (
//                       <div className="text-center text-[10px] sm:text-xs text-gray-400 pt-1 sm:pt-2">
//                         +{pendingRestaurants.length - 5} more restaurants
//                       </div>
//                     )}
//                   </div>
//                 )}
//               </div>

//               {/* Pending Food Items Column */}
//               <div className="flex-1 min-w-[200px]">
//                 <div className="flex items-center justify-between mb-3 sm:mb-4">
//                   <h3 className="text-xs sm:text-sm font-semibold text-gray-700 flex items-center gap-1.5 sm:gap-2">
//                     <Utensils className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-blue-500" />
//                     <span className="hidden xs:inline">Pending Food Items</span>
//                     <span className="xs:hidden">Food Items</span>
//                     <span className="ml-1 sm:ml-2 rounded-full bg-blue-100 px-1.5 sm:px-2 py-0.5 text-[10px] sm:text-xs font-medium text-blue-700">
//                       {pendingFoods.length}
//                     </span>
//                   </h3>
//                   {pendingFoods.length > 0 && (
//                     <Link
//                       href="/restaurants/pendingFoods"
//                       className="text-[10px] sm:text-xs font-medium text-blue-600 hover:text-blue-700 transition-colors flex items-center gap-0.5 sm:gap-1"
//                     >
//                       <span className="hidden xs:inline">View all</span>
//                       <span className="xs:hidden">All</span>
//                       <ChevronRight className="h-3 w-3" />
//                     </Link>
//                   )}
//                 </div>

//                 {pendingFoods.length === 0 ? (
//                   <EmptyState type="food items" icon={Utensils} />
//                 ) : (
//                   <div className="space-y-2 sm:space-y-3">
//                     {pendingFoods.slice(0, 5).map((food) => (
//                       <div
//                         key={food._id}
//                         className="group rounded-lg border border-gray-100 bg-white p-2.5 sm:p-3 transition-all duration-200 hover:shadow-md hover:border-gray-200"
//                       >
//                         <div className="flex items-center gap-2.5 sm:gap-3">
//                           <div className="flex h-8 w-8 sm:h-10 sm:w-10 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-100 to-blue-200 text-xs sm:text-sm font-semibold text-blue-700">
//                             {food.itemName?.charAt(0).toUpperCase() || "F"}
//                           </div>
//                           <div className="flex-1 min-w-0">
//                             <h4 className="text-xs sm:text-sm font-medium text-gray-900 truncate">
//                               {food.itemName || "Unnamed Food"}
//                             </h4>
//                             <p className="text-[10px] sm:text-xs text-gray-500 truncate">
//                               Restaurant: {food.restaurantName || "Unknown"}
//                             </p>
//                           </div>
//                           <div className="flex-shrink-0">
//                             <span className="inline-flex items-center rounded-full bg-yellow-50 px-1.5 sm:px-2 py-0.5 text-[8px] sm:text-xs font-medium text-yellow-700">
//                               Pending
//                             </span>
//                           </div>
//                         </div>
//                       </div>
//                     ))}
//                     {pendingFoods.length > 5 && (
//                       <div className="text-center text-[10px] sm:text-xs text-gray-400 pt-1 sm:pt-2">
//                         +{pendingFoods.length - 5} more food items
//                       </div>
//                     )}
//                   </div>
//                 )}
//               </div>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }


"use client";

import { useEffect } from "react";
import { useAdminStore } from "@/store/Store";
import { Clock, CheckCircle, Utensils } from "lucide-react";
import { DashboardHeader } from "./DashboardHeader";
import { StatCard } from "./StatCard";
import { PendingListSkeleton } from "./PendingListSkeleton";
import { PendingRestaurantsList } from "./PendingRestaurantsList";
import { PendingFoodsList } from "./PendingFoodsList";


export default function DashboardPage() {
  const {
    pendingRestaurants,
    approvedRestaurants,
    pendingFoods,
    pendingLoading,
    approvedLoading,
    pendingFoodLoading,
    pendingError,
    fetchPendingRestaurants,
    fetchApprovedRestaurants,
    fetchPendingFoods,
  } = useAdminStore();

  useEffect(() => {
    fetchPendingRestaurants();
    fetchApprovedRestaurants();
    fetchPendingFoods();
  }, [fetchPendingRestaurants, fetchApprovedRestaurants, fetchPendingFoods]);

  const isLoading = pendingLoading || pendingFoodLoading;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 p-3 sm:p-4 md:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">
        <DashboardHeader />

        {/* Stats Grid */}
        <div className="mb-4 sm:mb-6 md:mb-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <StatCard
            label="Pending Restaurants"
            value={pendingRestaurants.length}
            loading={pendingLoading}
            href="/restaurants/pending"
            icon={Clock}
            color="bg-orange-500"
          />
          <StatCard
            label="Approved Restaurants"
            value={approvedRestaurants.length}
            loading={approvedLoading}
            href="/restaurants/approved"
            icon={CheckCircle}
            color="bg-green-500"
          />
          <StatCard
            label="Pending Food Items"
            value={pendingFoods.length}
            loading={pendingFoodLoading}
            href="/restaurants/pendingFoods"
            icon={Utensils}
            color="bg-blue-500"
          />
        </div>

        {/* Pending Items Section - Two Columns */}
        <div className="rounded-2xl bg-white p-4 sm:p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4 sm:mb-6">
            <div>
              <h2 className="text-base sm:text-lg font-semibold text-gray-900">
                Pending Items
              </h2>
              <p className="text-xs sm:text-sm text-gray-500">
                View pending restaurants and food items awaiting review
              </p>
            </div>
          </div>

          {pendingError && (
            <div className="mb-4 rounded-lg bg-red-50 p-3 sm:p-4 text-xs sm:text-sm text-red-600 border border-red-100">
              {pendingError}
            </div>
          )}

          {isLoading ? (
            <div className="flex flex-col gap-6 md:flex-row md:gap-6">
              <PendingListSkeleton title="Pending Restaurants" />
              <PendingListSkeleton title="Pending Food Items" />
            </div>
          ) : (
            <div className="flex flex-col gap-6 md:flex-row md:gap-6">
              <PendingRestaurantsList restaurants={pendingRestaurants} />
              <PendingFoodsList foods={pendingFoods} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}