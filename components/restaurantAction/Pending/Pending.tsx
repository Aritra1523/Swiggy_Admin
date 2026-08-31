// "use client";

// import usePendingRestaurants from "@/customHooks/restaruntAction/usePendingRestaurants";
// import { useAdminStore } from "@/store/Store";
// import { useState, useRef, useEffect } from "react";
// import Swal from "sweetalert2";
// import { RestaurantDetailsModal } from "./RestaurantDetailsModal";
// import { Restaurant } from "@/types/Restaurant/restaurant";
// // Skeleton Components
// function StatsCardSkeleton() {
//   return (
//     <div className="rounded-lg bg-white p-4 shadow-sm animate-pulse">
//       <div className="flex items-center justify-between">
//         <div>
//           <div className="h-4 w-32 bg-gray-200 rounded" />
//           <div className="mt-2 h-8 w-12 bg-gray-200 rounded" />
//         </div>
//         <div className="h-12 w-12 rounded-lg bg-gray-200" />
//       </div>
//     </div>
//   );
// }
// const [selectedRestaurant, setSelectedRestaurant] = useState<Restaurant | null>(
//   null,
// );

// function SearchFilterSkeleton() {
//   return (
//     <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
//       <div className="flex flex-1 items-center gap-4">
//         <div className="relative flex-1 sm:max-w-xs">
//           <div className="h-10 w-full bg-gray-200 rounded-lg animate-pulse" />
//         </div>
//         <div className="h-10 w-[180px] bg-gray-200 rounded-lg animate-pulse" />
//       </div>
//       <div className="h-10 w-24 bg-gray-200 rounded-lg animate-pulse" />
//     </div>
//   );
// }

// function TableRowSkeleton() {
//   return (
//     <tr className="animate-pulse">
//       <td className="px-6 py-4">
//         <div className="flex items-center">
//           <div className="h-10 w-10 rounded-full bg-gray-200" />
//           <div className="ml-4">
//             <div className="h-4 w-32 bg-gray-200 rounded" />
//             <div className="mt-1 h-3 w-20 bg-gray-200 rounded" />
//           </div>
//         </div>
//       </td>
//       <td className="px-6 py-4">
//         <div className="h-4 w-24 bg-gray-200 rounded" />
//         <div className="mt-1 h-3 w-16 bg-gray-200 rounded" />
//       </td>
//       <td className="px-6 py-4">
//         <div className="h-4 w-32 bg-gray-200 rounded" />
//         <div className="mt-1 h-3 w-24 bg-gray-200 rounded" />
//       </td>
//       <td className="px-6 py-4">
//         <div className="h-6 w-20 bg-gray-200 rounded-full" />
//       </td>
//       <td className="px-6 py-4">
//         <div className="flex items-center gap-2">
//           <div className="h-8 w-16 bg-gray-200 rounded" />
//           <div className="h-8 w-16 bg-gray-200 rounded" />
//           <div className="h-8 w-16 bg-gray-200 rounded" />
//         </div>
//       </td>
//     </tr>
//   );
// }

// function TableSkeleton() {
//   return (
//     <div className="overflow-hidden rounded-lg bg-white shadow">
//       <div className="overflow-x-auto">
//         <table className="min-w-full divide-y divide-gray-200">
//           <thead className="bg-gray-50">
//             <tr>
//               {[1, 2, 3, 4, 5].map((i) => (
//                 <th key={i} className="px-6 py-3">
//                   <div className="h-3 w-20 bg-gray-200 rounded animate-pulse" />
//                 </th>
//               ))}
//             </tr>
//           </thead>
//           <tbody className="divide-y divide-gray-200 bg-white">
//             {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
//               <TableRowSkeleton key={i} />
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }

// export default function PendingRestaurantsPage() {
//   const { restaurants, loading, error, refetch } = usePendingRestaurants();
//   const updateRestaurantStatus = useAdminStore((s) => s.updateRestaurantStatus);
//   const actionLoadingIds = useAdminStore((s) => s.actionLoadingIds);

//   const [searchTerm, setSearchTerm] = useState("");
//   const [filterStatus, setFilterStatus] = useState("all");
//   const [isDropdownOpen, setIsDropdownOpen] = useState(false);
//   const dropdownRef = useRef<HTMLDivElement>(null);
//   const [actionError, setActionError] = useState<string | null>(null);

//   // Close dropdown when clicking outside
//   useEffect(() => {
//     const handleClickOutside = (event: MouseEvent) => {
//       if (
//         dropdownRef.current &&
//         !dropdownRef.current.contains(event.target as Node)
//       ) {
//         setIsDropdownOpen(false);
//       }
//     };
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   const handleApprove = async (id: string) => {
//     try {
//       await updateRestaurantStatus(id, "approved");

//       await Swal.fire({
//         icon: "success",
//         title: "Restaurant Approved",
//         text: "Restaurant has been approved successfully.",
//         timer: 1500,
//         showConfirmButton: false,
//       });
//     } catch (error: any) {
//       Swal.fire({
//         icon: "error",
//         title: "Approval Failed",
//         text: error.response?.data?.message || "Failed to approve restaurant",
//       });
//     }
//   };

//   const handleReject = async (id: string) => {
//     const result = await Swal.fire({
//       title: "Reject Restaurant?",
//       input: "textarea",
//       inputLabel: "Reason",
//       inputPlaceholder: "Enter rejection reason...",
//       inputAttributes: {
//         "aria-label": "Enter rejection reason",
//       },
//       showCancelButton: true,
//       confirmButtonText: "Reject",
//       confirmButtonColor: "#ef4444",
//       cancelButtonText: "Cancel",
//       inputValidator: (value) => {
//         if (!value?.trim()) {
//           return "Please enter a rejection reason";
//         }
//         return undefined;
//       },
//     });

//     if (!result.isConfirmed) {
//       return;
//     }

//     try {
//       await updateRestaurantStatus(id, "rejected", result.value.trim());

//       await Swal.fire({
//         icon: "success",
//         title: "Restaurant Rejected",
//         text: "The restaurant has been rejected.",
//         timer: 1500,
//         showConfirmButton: false,
//       });
//     } catch (error: any) {
//       Swal.fire({
//         icon: "error",
//         title: "Rejection Failed",
//         text: error.response?.data?.message || "Failed to reject restaurant",
//       });
//     }
//   };

//   // Filter restaurants
//   const filteredRestaurants = restaurants.filter((restaurant) => {
//     const matchesSearch =
//       restaurant.restaurantName
//         ?.toLowerCase()
//         .includes(searchTerm.toLowerCase()) ||
//       restaurant.ownerName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       restaurant.email?.toLowerCase().includes(searchTerm.toLowerCase());

//     const matchesStatus =
//       filterStatus === "all" || restaurant.status === filterStatus;

//     return matchesSearch && matchesStatus;
//   });

//   // Stats
//   const total = restaurants.length;
//   const pending = restaurants.filter(
//     (r) => r.status === "pending" || r.status === "review",
//   ).length;

//   const statusOptions = [
//     { value: "all", label: "All applications" },
//     { value: "pending", label: "Pending" },
//   ];

//   const getCurrentStatusLabel = () => {
//     const option = statusOptions.find((opt) => opt.value === filterStatus);
//     return option ? option.label : "All applications";
//   };

//   // Loading state with skeleton
//   if (loading) {
//     return (
//       <div className="min-h-screen bg-gray-50 p-6">
//         <div className="mx-auto max-w-7xl">
//           {/* Header Skeleton */}
//           <div className="mb-6">
//             <div className="h-8 w-64 bg-gray-200 rounded animate-pulse" />
//             <div className="mt-1 h-4 w-80 bg-gray-200 rounded animate-pulse" />
//           </div>

//           {/* Stats Cards Skeleton */}
//           <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
//             <StatsCardSkeleton />
//             <StatsCardSkeleton />
//             <StatsCardSkeleton />
//           </div>

//           {/* Search and Filter Skeleton */}
//           <SearchFilterSkeleton />

//           {/* Table Skeleton */}
//           <TableSkeleton />
//         </div>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="p-8">
//         <div className="rounded-lg border border-red-200 bg-red-50 p-6 text-center">
//           <p className="text-red-500">{error}</p>
//           <button
//             onClick={refetch}
//             className="mt-4 rounded-lg bg-orange-500 px-5 py-2 text-white transition-colors hover:bg-orange-600"
//           >
//             Retry
//           </button>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-50 p-6">
//       <div className="mx-auto max-w-7xl">
//         {/* Header */}
//         <div className="mb-6">
//           <h1 className="text-2xl font-bold text-gray-900">
//             Pending Restaurants applications
//           </h1>
//           <p className="text-sm text-gray-600">
//             Review and manage restaurant partner requests
//           </p>
//         </div>

//         {/* Stats Cards */}
//         <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
//           <div className="rounded-lg bg-white p-4 shadow-sm transition-shadow hover:shadow-md">
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-sm font-medium text-gray-500">
//                   Total applications
//                 </p>
//                 <p className="text-2xl font-bold text-gray-900">{total}</p>
//               </div>
//               <div className="rounded-lg bg-blue-50 p-3">
//                 <svg
//                   className="h-6 w-6 text-blue-600"
//                   fill="none"
//                   stroke="currentColor"
//                   viewBox="0 0 24 24"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth={2}
//                     d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
//                   />
//                 </svg>
//               </div>
//             </div>
//           </div>

//           <div className="rounded-lg bg-white p-4 shadow-sm transition-shadow hover:shadow-md">
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-sm font-medium text-gray-500">
//                   Pending review
//                 </p>
//                 <p className="text-2xl font-bold text-yellow-600">{pending}</p>
//               </div>
//               <div className="rounded-lg bg-yellow-50 p-3">
//                 <svg
//                   className="h-6 w-6 text-yellow-600"
//                   fill="none"
//                   stroke="currentColor"
//                   viewBox="0 0 24 24"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth={2}
//                     d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
//                   />
//                 </svg>
//               </div>
//             </div>
//           </div>
//         </div>

//         {actionError && (
//           <p className="mb-4 text-sm text-red-600">{actionError}</p>
//         )}

//         {/* Search and Filter */}
//         <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
//           <div className="flex flex-1 items-center gap-4">
//             <div className="relative flex-1 sm:max-w-xs">
//               <input
//                 type="text"
//                 placeholder="Search restaurant or owner"
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//                 className="w-full rounded-lg border border-gray-300 px-4 py-2 pl-10 text-sm focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
//               />
//               <svg
//                 className="absolute left-3 top-2.5 h-4 w-4 text-gray-400"
//                 fill="none"
//                 stroke="currentColor"
//                 viewBox="0 0 24 24"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth={2}
//                   d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
//                 />
//               </svg>
//             </div>

//             {/* Custom Dropdown */}
//             <div className="relative" ref={dropdownRef}>
//               <button
//                 type="button"
//                 onClick={() => setIsDropdownOpen(!isDropdownOpen)}
//                 className="flex min-w-[180px] items-center justify-between rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
//               >
//                 <span>{getCurrentStatusLabel()}</span>
//                 <svg
//                   className={`ml-2 h-4 w-4 text-gray-400 transition-transform ${isDropdownOpen ? "rotate-180" : ""}`}
//                   fill="none"
//                   stroke="currentColor"
//                   viewBox="0 0 24 24"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth={2}
//                     d="M19 9l-7 7-7-7"
//                   />
//                 </svg>
//               </button>

//               {isDropdownOpen && (
//                 <div className="absolute left-0 right-0 z-10 mt-1 rounded-lg border border-gray-200 bg-white py-1 shadow-lg">
//                   {statusOptions.map((option) => (
//                     <button
//                       key={option.value}
//                       onClick={() => {
//                         setFilterStatus(option.value);
//                         setIsDropdownOpen(false);
//                       }}
//                       className={`flex w-full items-center px-4 py-2 text-sm hover:bg-gray-50 ${
//                         filterStatus === option.value ? "bg-orange-50" : ""
//                       }`}
//                     >
//                       <span
//                         className={
//                           filterStatus === option.value
//                             ? "text-orange-600 font-medium"
//                             : ""
//                         }
//                       >
//                         {option.label}
//                       </span>
//                       {filterStatus === option.value && (
//                         <svg
//                           className="ml-auto h-4 w-4 text-orange-500"
//                           fill="none"
//                           stroke="currentColor"
//                           viewBox="0 0 24 24"
//                         >
//                           <path
//                             strokeLinecap="round"
//                             strokeLinejoin="round"
//                             strokeWidth={2}
//                             d="M5 13l4 4L19 7"
//                           />
//                         </svg>
//                       )}
//                     </button>
//                   ))}
//                 </div>
//               )}
//             </div>
//           </div>

//           <button
//             onClick={refetch}
//             className="flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
//           >
//             <svg
//               className="h-4 w-4"
//               fill="none"
//               stroke="currentColor"
//               viewBox="0 0 24 24"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth={2}
//                 d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
//               />
//             </svg>
//             Refresh
//           </button>
//         </div>

//         {/* Empty State */}
//         {filteredRestaurants.length === 0 ? (
//           <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-300 bg-gray-50 p-12">
//             <div className="rounded-full bg-gray-100 p-4 mb-4">
//               <svg
//                 className="h-12 w-12 text-gray-400"
//                 fill="none"
//                 stroke="currentColor"
//                 viewBox="0 0 24 24"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth={2}
//                   d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
//                 />
//               </svg>
//             </div>
//             <h3 className="text-lg font-medium text-gray-900">
//               No pending applications
//             </h3>
//             <p className="text-gray-500">
//               All restaurant applications have been reviewed.
//             </p>
//           </div>
//         ) : (
//           /* Table */
//           <div className="overflow-hidden rounded-lg bg-white shadow">
//             <div className="overflow-x-auto">
//               <table className="min-w-full divide-y divide-gray-200">
//                 <thead className="bg-gray-50">
//                   <tr>
//                     <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
//                       Restaurant
//                     </th>
//                     <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
//                       Owner
//                     </th>
//                     <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
//                       Email
//                     </th>
//                     <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
//                       Status
//                     </th>
//                     <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
//                       Action
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody className="divide-y divide-gray-200 bg-white">
//                   {filteredRestaurants.map((restaurant) => {
//                     const isActing = !!actionLoadingIds[restaurant._id];

//                     return (
//                       <tr
//                         key={restaurant._id}
//                         className="hover:bg-gray-50 transition-colors"
//                       >
//                         <td className="px-6 py-4">
//                           <div className="flex items-center">
//                             <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-100 text-orange-600">
//                               <span className="font-medium">
//                                 {restaurant.restaurantName?.charAt(0) || "R"}
//                               </span>
//                             </div>
//                             <div className="ml-4">
//                               <div className="text-sm font-medium text-gray-900">
//                                 {restaurant.restaurantName}
//                               </div>
//                               <div className="text-xs text-gray-500">
//                                 {restaurant.outletType || "Restaurant"}
//                               </div>
//                             </div>
//                           </div>
//                         </td>
//                         <td className="px-6 py-4">
//                           <div className="text-sm text-gray-900">
//                             {restaurant.ownerName}
//                           </div>
//                           <div className="text-xs text-gray-500">
//                             Step {restaurant.onboardingStep}/3
//                           </div>
//                         </td>
//                         <td className="px-6 py-4">
//                           <div className="text-sm text-gray-900">
//                             {restaurant.email}
//                           </div>
//                           <div className="text-xs text-gray-500">
//                             {restaurant.phone}
//                           </div>
//                         </td>
//                         <td className="px-6 py-4">
//                           <span className="inline-flex rounded-full bg-yellow-100 px-3 py-1 text-xs font-semibold text-yellow-800">
//                             Pending
//                           </span>
//                         </td>
//                         <td className="px-6 py-4">
//                           <div className="flex items-center gap-2">
//                             <button
//                               onClick={() => handleApprove(restaurant._id)}
//                               disabled={isActing}
//                               className="rounded bg-green-500 px-3 py-1 text-xs font-medium text-white transition-colors hover:bg-green-600 disabled:opacity-50"
//                             >
//                               {isActing ? "..." : "Approve"}
//                             </button>
//                             <button
//                               onClick={() => handleReject(restaurant._id)}
//                               disabled={isActing}
//                               className="rounded bg-red-500 px-3 py-1 text-xs font-medium text-white transition-colors hover:bg-red-600 disabled:opacity-50"
//                             >
//                               Reject
//                             </button>
//                             <button
//                               onClick={() => setSelectedRestaurant(restaurant)}
//                               className="rounded bg-blue-500 px-3 py-1 text-xs font-medium text-white transition-colors hover:bg-blue-600"
//                             >
//                               View Details
//                             </button>
//                           </div>
//                         </td>
//                       </tr>
//                     );
//                   })}
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         )}
//       </div>
//       {selectedRestaurant && (
//   <RestaurantDetailsModal
//     restaurant={selectedRestaurant}
//     onClose={() => setSelectedRestaurant(null)}
//     onApprove={handleApprove}
//     onReject={handleReject}
//     isLoading={!!actionLoadingIds[selectedRestaurant._id]}
//   />
// )}
//     </div>
//   );
// }



"use client";

import usePendingRestaurants from "@/customHooks/restaruntAction/usePendingRestaurants";
import { useAdminStore } from "@/store/Store";
import { useState, useRef, useEffect } from "react";
import Swal from "sweetalert2";
import { RestaurantDetailsModal } from "./RestaurantDetailsModal";
import { Restaurant } from "@/types/Restaurant/restaurant";

// Skeleton Components
function StatsCardSkeleton() {
  return (
    <div className="rounded-lg bg-white p-4 shadow-sm animate-pulse">
      <div className="flex items-center justify-between">
        <div>
          <div className="h-4 w-32 bg-gray-200 rounded" />
          <div className="mt-2 h-8 w-12 bg-gray-200 rounded" />
        </div>
        <div className="h-12 w-12 rounded-lg bg-gray-200" />
      </div>
    </div>
  );
}

function SearchFilterSkeleton() {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-1 items-center gap-4">
        <div className="relative flex-1 sm:max-w-xs">
          <div className="h-10 w-full bg-gray-200 rounded-lg animate-pulse" />
        </div>
        <div className="h-10 w-[180px] bg-gray-200 rounded-lg animate-pulse" />
      </div>
      <div className="h-10 w-24 bg-gray-200 rounded-lg animate-pulse" />
    </div>
  );
}

function TableRowSkeleton() {
  return (
    <tr className="animate-pulse">
      <td className="px-6 py-4">
        <div className="flex items-center">
          <div className="h-10 w-10 rounded-full bg-gray-200" />
          <div className="ml-4">
            <div className="h-4 w-32 bg-gray-200 rounded" />
            <div className="mt-1 h-3 w-20 bg-gray-200 rounded" />
          </div>
        </div>
      </td>
      <td className="px-6 py-4">
        <div className="h-4 w-24 bg-gray-200 rounded" />
        <div className="mt-1 h-3 w-16 bg-gray-200 rounded" />
      </td>
      <td className="px-6 py-4">
        <div className="h-4 w-32 bg-gray-200 rounded" />
        <div className="mt-1 h-3 w-24 bg-gray-200 rounded" />
      </td>
      <td className="px-6 py-4">
        <div className="h-6 w-20 bg-gray-200 rounded-full" />
      </td>
      <td className="px-6 py-4">
        <div className="flex items-center gap-2">
          <div className="h-8 w-16 bg-gray-200 rounded" />
          <div className="h-8 w-16 bg-gray-200 rounded" />
          <div className="h-8 w-16 bg-gray-200 rounded" />
        </div>
      </td>
    </tr>
  );
}

function TableSkeleton() {
  return (
    <div className="overflow-hidden rounded-lg bg-white shadow">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              {[1, 2, 3, 4, 5].map((i) => (
                <th key={i} className="px-6 py-3">
                  <div className="h-3 w-20 bg-gray-200 rounded animate-pulse" />
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <TableRowSkeleton key={i} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function PendingRestaurantsPage() {
  const { restaurants, loading, error, refetch } = usePendingRestaurants();
  const updateRestaurantStatus = useAdminStore((s) => s.updateRestaurantStatus);
  const actionLoadingIds = useAdminStore((s) => s.actionLoadingIds);

  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [selectedRestaurant, setSelectedRestaurant] = useState<Restaurant | null>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleApprove = async (id: string) => {
    try {
      await updateRestaurantStatus(id, "approved");

      await Swal.fire({
        icon: "success",
        title: "Restaurant Approved",
        text: "Restaurant has been approved successfully.",
        timer: 1500,
        showConfirmButton: false,
      });
    } catch (error: any) {
      Swal.fire({
        icon: "error",
        title: "Approval Failed",
        text: error.response?.data?.message || "Failed to approve restaurant",
      });
    }
  };

  const handleReject = async (id: string) => {
    const result = await Swal.fire({
      title: "Reject Restaurant?",
      input: "textarea",
      inputLabel: "Reason",
      inputPlaceholder: "Enter rejection reason...",
      inputAttributes: {
        "aria-label": "Enter rejection reason",
      },
      showCancelButton: true,
      confirmButtonText: "Reject",
      confirmButtonColor: "#ef4444",
      cancelButtonText: "Cancel",
      inputValidator: (value) => {
        if (!value?.trim()) {
          return "Please enter a rejection reason";
        }
        return undefined;
      },
    });

    if (!result.isConfirmed) {
      return;
    }

    try {
      await updateRestaurantStatus(id, "rejected", result.value.trim());

      await Swal.fire({
        icon: "success",
        title: "Restaurant Rejected",
        text: "The restaurant has been rejected.",
        timer: 1500,
        showConfirmButton: false,
      });
    } catch (error: any) {
      Swal.fire({
        icon: "error",
        title: "Rejection Failed",
        text: error.response?.data?.message || "Failed to reject restaurant",
      });
    }
  };

  // Filter restaurants
  const filteredRestaurants = restaurants.filter((restaurant) => {
    const matchesSearch =
      restaurant.restaurantName
        ?.toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      restaurant.ownerName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      restaurant.email?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      filterStatus === "all" || restaurant.status === filterStatus;

    return matchesSearch && matchesStatus;
  });

  // Stats
  const total = restaurants.length;
  const pending = restaurants.filter(
    (r) => r.status === "pending" || r.status === "review",
  ).length;

  const statusOptions = [
    { value: "all", label: "All applications" },
    { value: "pending", label: "Pending" },
  ];

  const getCurrentStatusLabel = () => {
    const option = statusOptions.find((opt) => opt.value === filterStatus);
    return option ? option.label : "All applications";
  };

  // Loading state with skeleton
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="mx-auto max-w-7xl">
          {/* Header Skeleton */}
          <div className="mb-6">
            <div className="h-8 w-64 bg-gray-200 rounded animate-pulse" />
            <div className="mt-1 h-4 w-80 bg-gray-200 rounded animate-pulse" />
          </div>

          {/* Stats Cards Skeleton */}
          <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <StatsCardSkeleton />
            <StatsCardSkeleton />
            <StatsCardSkeleton />
          </div>

          {/* Search and Filter Skeleton */}
          <SearchFilterSkeleton />

          {/* Table Skeleton */}
          <TableSkeleton />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-8">
        <div className="rounded-lg border border-red-200 bg-red-50 p-6 text-center">
          <p className="text-red-500">{error}</p>
          <button
            onClick={refetch}
            className="mt-4 rounded-lg bg-orange-500 px-5 py-2 text-white transition-colors hover:bg-orange-600"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">
            Pending Restaurants applications
          </h1>
          <p className="text-sm text-gray-600">
            Review and manage restaurant partner requests
          </p>
        </div>

        {/* Stats Cards */}
        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-lg bg-white p-4 shadow-sm transition-shadow hover:shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">
                  Total applications
                </p>
                <p className="text-2xl font-bold text-gray-900">{total}</p>
              </div>
              <div className="rounded-lg bg-blue-50 p-3">
                <svg
                  className="h-6 w-6 text-blue-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                  />
                </svg>
              </div>
            </div>
          </div>

          <div className="rounded-lg bg-white p-4 shadow-sm transition-shadow hover:shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">
                  Pending review
                </p>
                <p className="text-2xl font-bold text-yellow-600">{pending}</p>
              </div>
              <div className="rounded-lg bg-yellow-50 p-3">
                <svg
                  className="h-6 w-6 text-yellow-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {actionError && (
          <p className="mb-4 text-sm text-red-600">{actionError}</p>
        )}

        {/* Search and Filter */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-1 items-center gap-4">
            <div className="relative flex-1 sm:max-w-xs">
              <input
                type="text"
                placeholder="Search restaurant or owner"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-4 py-2 pl-10 text-sm focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
              />
              <svg
                className="absolute left-3 top-2.5 h-4 w-4 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>

            {/* Custom Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex min-w-[180px] items-center justify-between rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
              >
                <span>{getCurrentStatusLabel()}</span>
                <svg
                  className={`ml-2 h-4 w-4 text-gray-400 transition-transform ${isDropdownOpen ? "rotate-180" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              {isDropdownOpen && (
                <div className="absolute left-0 right-0 z-10 mt-1 rounded-lg border border-gray-200 bg-white py-1 shadow-lg">
                  {statusOptions.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => {
                        setFilterStatus(option.value);
                        setIsDropdownOpen(false);
                      }}
                      className={`flex w-full items-center px-4 py-2 text-sm hover:bg-gray-50 ${
                        filterStatus === option.value ? "bg-orange-50" : ""
                      }`}
                    >
                      <span
                        className={
                          filterStatus === option.value
                            ? "text-orange-600 font-medium"
                            : ""
                        }
                      >
                        {option.label}
                      </span>
                      {filterStatus === option.value && (
                        <svg
                          className="ml-auto h-4 w-4 text-orange-500"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <button
            onClick={refetch}
            className="flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
              />
            </svg>
            Refresh
          </button>
        </div>

        {/* Empty State */}
        {filteredRestaurants.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-300 bg-gray-50 p-12">
            <div className="rounded-full bg-gray-100 p-4 mb-4">
              <svg
                className="h-12 w-12 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900">
              No pending applications
            </h3>
            <p className="text-gray-500">
              All restaurant applications have been reviewed.
            </p>
          </div>
        ) : (
          /* Table */
          <div className="overflow-hidden rounded-lg bg-white shadow">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                      Restaurant
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                      Owner
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                      Email
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  {filteredRestaurants.map((restaurant) => {
                    const isActing = !!actionLoadingIds[restaurant._id];

                    return (
                      <tr
                        key={restaurant._id}
                        className="hover:bg-gray-50 transition-colors"
                      >
                        <td className="px-6 py-4">
                          <div className="flex items-center">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-100 text-orange-600">
                              <span className="font-medium">
                                {restaurant.restaurantName?.charAt(0) || "R"}
                              </span>
                            </div>
                            <div className="ml-4">
                              <div className="text-sm font-medium text-gray-900">
                                {restaurant.restaurantName}
                              </div>
                              <div className="text-xs text-gray-500">
                                {restaurant.outletType || "Restaurant"}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-sm text-gray-900">
                            {restaurant.ownerName}
                          </div>
                          <div className="text-xs text-gray-500">
                            Step {restaurant.onboardingStep}/3
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-sm text-gray-900">
                            {restaurant.email}
                          </div>
                          <div className="text-xs text-gray-500">
                            {restaurant.phone}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="inline-flex rounded-full bg-yellow-100 px-3 py-1 text-xs font-semibold text-yellow-800">
                            Pending
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
  <button
    onClick={() => handleApprove(restaurant._id)}
    disabled={isActing}
    className="rounded bg-green-500 px-3 py-1 text-xs font-medium text-white transition-colors hover:bg-green-600 disabled:opacity-50"
    aria-label="Approve restaurant"
  >
    {isActing ? "..." : (
      <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
      </svg>
    )}
  </button>
  
  <button
    onClick={() => handleReject(restaurant._id)}
    disabled={isActing}
    className="rounded bg-red-500 px-3 py-1 text-xs font-medium text-white transition-colors hover:bg-red-600 disabled:opacity-50"
    aria-label="Reject restaurant"
  >
    <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
      <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
    </svg>
  </button>
  
  <button
    onClick={() => setSelectedRestaurant(restaurant)}
    className="rounded bg-blue-500 px-3 py-1 text-xs font-medium text-white transition-colors hover:bg-blue-600"
    aria-label="View restaurant details"
  >
    <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
      <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
      <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7s-8.268-2.943-9.542-7zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
    </svg>
  </button>
</div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
      {selectedRestaurant && (
        <RestaurantDetailsModal
          restaurant={selectedRestaurant}
          onClose={() => setSelectedRestaurant(null)}
          onApprove={handleApprove}
          onReject={handleReject}
          isLoading={!!actionLoadingIds[selectedRestaurant._id]}
        />
      )}
    </div>
  );
}