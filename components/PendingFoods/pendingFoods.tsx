// "use client";

// import usePendingFoods from "@/hooks/foodAction/usePendingFoods";
// import { useAdminStore } from "@/store/Store";
// import Swal from "sweetalert2";
// import {
//   FiRefreshCw,
//   FiCheckCircle,
//   FiXCircle,
//   FiEye,
//   FiClock,
//   FiFilter,
//   FiSearch,
//   FiChevronLeft,
//   FiChevronRight,
//   FiChevronDown,
//   FiGrid,
//   FiList,
// } from "react-icons/fi";
// import { useState, useMemo } from "react";

// // ============================================
// // SKELETON COMPONENTS
// // ============================================

// function TableRowSkeleton() {
//   return (
//     <tr className="animate-pulse">
//       <td className="px-3 py-3 sm:px-4 sm:py-4">
//         <div className="flex items-center gap-2 sm:gap-3">
//           <div className="h-10 w-10 rounded-lg bg-gray-200 sm:h-12 sm:w-12" />
//           <div className="space-y-1.5 sm:space-y-2">
//             <div className="h-3.5 w-20 rounded bg-gray-200 sm:h-4 sm:w-28" />
//             <div className="h-2.5 w-28 rounded bg-gray-200 sm:h-3 sm:w-40" />
//           </div>
//         </div>
//       </td>
//       <td className="px-3 py-3 sm:px-4 sm:py-4">
//         <div className="h-5 w-14 rounded-full bg-gray-200 sm:w-16" />
//       </td>
//       <td className="px-3 py-3 sm:px-4 sm:py-4">
//         <div className="h-3.5 w-12 rounded bg-gray-200 sm:h-4 sm:w-16" />
//       </td>
//       <td className="px-3 py-3 sm:px-4 sm:py-4">
//         <div className="h-5 w-12 rounded-full bg-gray-200 sm:w-16" />
//       </td>
//       <td className="px-3 py-3 sm:px-4 sm:py-4">
//         <div className="space-y-1">
//           <div className="h-4 w-14 rounded bg-gray-200 sm:w-20" />
//           <div className="h-2.5 w-8 rounded bg-gray-200 sm:w-12" />
//         </div>
//       </td>
//       <td className="px-3 py-3 sm:px-4 sm:py-4">
//         <div className="h-3.5 w-10 rounded bg-gray-200 sm:h-4 sm:w-14" />
//       </td>
//       <td className="px-3 py-3 sm:px-4 sm:py-4">
//         <div className="h-5 w-16 rounded-full bg-gray-200 sm:w-20" />
//       </td>
//       <td className="px-3 py-3 sm:px-4 sm:py-4">
//         <div className="flex items-center justify-end gap-1">
//           <div className="h-8 w-8 rounded-lg bg-gray-200" />
//           <div className="h-8 w-8 rounded-lg bg-gray-200" />
//           <div className="h-8 w-8 rounded-lg bg-gray-200" />
//         </div>
//       </td>
//     </tr>
//   );
// }

// function TableSkeleton() {
//   return (
//     <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
//       <div className="overflow-x-auto">
//         <table className="min-w-full divide-y divide-gray-200">
//           <thead className="bg-gray-50">
//             <tr>
//               {Array.from({ length: 8 }).map((_, i) => (
//                 <th key={i} className="px-3 py-3 sm:px-4 sm:py-3.5">
//                   <div className="h-3 w-10 animate-pulse rounded bg-gray-200 sm:w-14" />
//                 </th>
//               ))}
//             </tr>
//           </thead>
//           <tbody className="divide-y divide-gray-200 bg-white">
//             {Array.from({ length: 6 }).map((_, i) => (
//               <TableRowSkeleton key={i} />
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }

// function MobileCardSkeleton() {
//   return (
//     <div className="animate-pulse border-b border-gray-100 p-4">
//       <div className="flex items-center gap-3">
//         <div className="h-14 w-14 rounded-lg bg-gray-200" />
//         <div className="flex-1 space-y-2">
//           <div className="h-4 w-28 rounded bg-gray-200" />
//           <div className="h-3 w-36 rounded bg-gray-200" />
//         </div>
//       </div>
//       <div className="mt-3 grid grid-cols-2 gap-2">
//         {Array.from({ length: 4 }).map((_, i) => (
//           <div key={i} className="h-3.5 w-14 rounded bg-gray-200" />
//         ))}
//       </div>
//     </div>
//   );
// }

// // ============================================
// // MAIN COMPONENT
// // ============================================

// export default function PendingFoodsPage() {
//   const { foods, loading, error, refetch } = usePendingFoods();
//   const approveFood = useAdminStore((state) => state.approveFood);
//   const foodActionLoadingIds = useAdminStore(
//     (state) => state.foodActionLoadingIds,
//   );

//   // State
//   const [searchTerm, setSearchTerm] = useState("");
//   const [filterCategory, setFilterCategory] = useState("all");
//   const [selectedFood, setSelectedFood] = useState(null);
//   const [showDetailsModal, setShowDetailsModal] = useState(false);
//   const [currentPage, setCurrentPage] = useState(1);
//   const [expandedId, setExpandedId] = useState<string | null>(null);
//   const [viewMode, setViewMode] = useState<"table" | "grid">("table");
//   const itemsPerPage = 10;

//   // Get unique categories
//   const categories = useMemo(
//     () => ["all", ...new Set(foods.map((food) => food.category))],
//     [foods],
//   );

//   // Filter foods
//   const filteredFoods = useMemo(() => {
//     return foods.filter((food) => {
//       const matchesSearch =
//         food.itemName.toLowerCase().includes(searchTerm.toLowerCase()) ||
//         food.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
//         food.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
//         food.cuisine.toLowerCase().includes(searchTerm.toLowerCase());

//       const matchesCategory =
//         filterCategory === "all" || food.category === filterCategory;

//       return matchesSearch && matchesCategory;
//     });
//   }, [foods, searchTerm, filterCategory]);

//   // Pagination
//   const totalPages = Math.ceil(filteredFoods.length / itemsPerPage);
//   const startIndex = (currentPage - 1) * itemsPerPage;
//   const endIndex = Math.min(startIndex + itemsPerPage, filteredFoods.length);
//   const currentFoods = filteredFoods.slice(startIndex, endIndex);

//   // Handlers
//   const handleApprove = async (foodId: string) => {
//     try {
//       await approveFood(foodId);
//       await Swal.fire({
//         icon: "success",
//         title: "Food Approved",
//         text: "Food has been approved successfully.",
//         timer: 1500,
//         showConfirmButton: false,
//       });
//     } catch (error: any) {
//       await Swal.fire({
//         icon: "error",
//         title: "Approval Failed",
//         text: error.response?.data?.message || "Failed to approve food",
//       });
//     }
//   };

//   const handleReject = async (foodId: string) => {
//     const result = await Swal.fire({
//       title: "Reject Food?",
//       text: "Are you sure you want to reject this food item?",
//       icon: "warning",
//       showCancelButton: true,
//       confirmButtonColor: "#dc2626",
//       cancelButtonColor: "#6b7280",
//       confirmButtonText: "Yes, reject it",
//       cancelButtonText: "Cancel",
//     });

//     if (result.isConfirmed) {
//       try {
//         await Swal.fire({
//           icon: "success",
//           title: "Food Rejected",
//           text: "Food has been rejected successfully.",
//           timer: 1500,
//           showConfirmButton: false,
//         });
//       } catch (error: any) {
//         await Swal.fire({
//           icon: "error",
//           title: "Rejection Failed",
//           text: error.response?.data?.message || "Failed to reject food",
//         });
//       }
//     }
//   };

//   const handleViewDetails = (food: any) => {
//     setSelectedFood(food);
//     setShowDetailsModal(true);
//   };

//   const handleClearFilters = () => {
//     setSearchTerm("");
//     setFilterCategory("all");
//     setCurrentPage(1);
//   };

//   // Loading state
//   if (loading) {
//     return (
//       <div className="min-h-screen bg-gray-50 p-3 sm:p-4 md:p-6">
//         <div className="mb-4 sm:mb-6 md:mb-8">
//           <div className="flex flex-col items-start justify-between gap-3 md:flex-row md:items-center">
//             <div>
//               <div className="h-7 w-32 animate-pulse rounded bg-gray-200 sm:h-9 sm:w-44" />
//               <div className="mt-1 h-3 w-40 animate-pulse rounded bg-gray-200 sm:h-4 sm:w-56" />
//             </div>
//           </div>
//         </div>

//         <div className="mb-4 flex flex-col gap-3 sm:mb-6 sm:flex-row sm:items-center sm:justify-between">
//           <div className="relative flex-1 max-w-md">
//             <div className="h-10 w-full animate-pulse rounded-lg bg-gray-200 sm:h-11" />
//           </div>
//           <div className="flex items-center gap-2">
//             <div className="h-4 w-4 animate-pulse rounded bg-gray-200" />
//             <div className="h-10 w-32 animate-pulse rounded-lg bg-gray-200 sm:h-11 sm:w-40" />
//           </div>
//         </div>

//         <div className="hidden md:block">
//           <TableSkeleton />
//         </div>

//         <div className="md:hidden">
//           <div className="rounded-xl border border-gray-200 bg-white shadow-sm">
//             {Array.from({ length: 4 }).map((_, i) => (
//               <MobileCardSkeleton key={i} />
//             ))}
//           </div>
//         </div>
//       </div>
//     );
//   }

//   // Error state
//   if (error) {
//     return (
//       <div className="flex min-h-[calc(100vh-200px)] items-center justify-center p-4">
//         <div className="text-center">
//           <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-100 text-red-500 sm:h-16 sm:w-16">
//             <FiXCircle className="h-6 w-6 sm:h-8 sm:w-8" />
//           </div>
//           <p className="text-sm text-red-500 sm:text-base">{error}</p>
//           <button
//             onClick={refetch}
//             className="mt-4 inline-flex items-center gap-2 rounded-lg bg-orange-500 px-4 py-2 text-sm text-white transition-colors hover:bg-orange-600 sm:px-5 sm:py-2.5 sm:text-base"
//           >
//             <FiRefreshCw className="h-4 w-4" />
//             Retry
//           </button>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-50 p-3 sm:p-4 md:p-6">
//       {/* ============================================
//       PAGE HEADER
//       ============================================ */}
//       <div className="mb-4 sm:mb-6 md:mb-8">
//         <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center sm:gap-4">
//           <div>
//             <h1 className="text-xl font-bold text-gray-900 sm:text-2xl md:text-3xl">
//               Pending Foods
//             </h1>
//             <p className="mt-0.5 text-xs text-gray-500 sm:mt-1 sm:text-sm">
//               Review and manage food items waiting for approval
//             </p>
//           </div>

//           <div className="flex w-full items-center gap-2 sm:w-auto sm:gap-3">
//             <div className="flex flex-1 items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-1.5 shadow-sm sm:flex-none sm:gap-2 sm:px-4 sm:py-2">
//               <FiClock className="h-3.5 w-3.5 text-yellow-500 sm:h-4 sm:w-4" />
//               <span className="text-xs font-medium text-gray-700 sm:text-sm">
//                 {foods.length} Pending
//               </span>
//             </div>

//             <button
//               onClick={refetch}
//               className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs shadow-sm transition-colors hover:bg-gray-50 sm:gap-2 sm:px-4 sm:py-2 sm:text-sm"
//             >
//               <FiRefreshCw className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
//               <span className="hidden xs:inline">Refresh</span>
//             </button>

//             {/* View Toggle - Mobile Only */}
//             <button
//               onClick={() => setViewMode(viewMode === "table" ? "grid" : "table")}
//               className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-2.5 py-1.5 text-xs shadow-sm transition-colors hover:bg-gray-50 md:hidden sm:px-3 sm:py-2"
//             >
//               {viewMode === "table" ? (
//                 <FiGrid className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
//               ) : (
//                 <FiList className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
//               )}
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* ============================================
//       FILTERS
//       ============================================ */}
//       <div className="mb-4 flex flex-col gap-3 sm:mb-6 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
//         <div className="relative flex-1 max-w-full sm:max-w-md">
//           <FiSearch className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-gray-400 sm:left-3 sm:h-4 sm:w-4" />
//           <input
//             type="text"
//             placeholder="Search by name, category, cuisine..."
//             value={searchTerm}
//             onChange={(e) => {
//               setSearchTerm(e.target.value);
//               setCurrentPage(1);
//             }}
//             className="w-full rounded-lg border border-gray-200 bg-white py-2 pl-8 pr-3 text-xs focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-200 transition-all sm:py-2.5 sm:pl-10 sm:pr-4 sm:text-sm"
//           />
//         </div>

//         <div className="flex items-center gap-2 sm:gap-3">
//           <FiFilter className="h-3.5 w-3.5 text-gray-400 sm:h-4 sm:w-4" />
//           <select
//             value={filterCategory}
//             onChange={(e) => {
//               setFilterCategory(e.target.value);
//               setCurrentPage(1);
//             }}
//             className="max-w-[140px] rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-200 transition-all sm:max-w-none sm:px-4 sm:py-2.5 sm:text-sm"
//           >
//             {categories.map((category) => (
//               <option key={category} value={category}>
//                 {category === "all" ? "All Categories" : category}
//               </option>
//             ))}
//           </select>
//         </div>
//       </div>

//       {/* ============================================
//       EMPTY STATE
//       ============================================ */}
//       {filteredFoods.length === 0 ? (
//         <div className="rounded-xl border bg-white p-8 text-center sm:p-12">
//           <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-gray-100 text-3xl sm:mb-4 sm:h-20 sm:w-20 sm:text-4xl">
//             🍴
//           </div>
//           <h2 className="text-lg font-semibold text-gray-900 sm:text-xl">
//             No Pending Foods
//           </h2>
//           <p className="mt-1 text-xs text-gray-500 sm:text-sm">
//             {searchTerm || filterCategory !== "all"
//               ? "No foods match your current filters."
//               : "There are currently no food items waiting for approval."}
//           </p>
//           {(searchTerm || filterCategory !== "all") && (
//             <button
//               onClick={handleClearFilters}
//               className="mt-3 text-xs font-medium text-orange-500 hover:text-orange-600 sm:mt-4 sm:text-sm"
//             >
//               Clear filters
//             </button>
//           )}
//         </div>
//       ) : (
//         <>
//           {/* ============================================
//           DESKTOP TABLE VIEW
//           ============================================ */}
//           <div className="hidden overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm md:block">
//             <div className="overflow-x-auto">
//               <table className="min-w-full divide-y divide-gray-200">
//                 <thead className="bg-gray-50">
//                   <tr>
//                     <th className="px-3 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 sm:px-4 sm:py-3.5">
//                       Food Item
//                     </th>
//                     <th className="px-3 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 sm:px-4 sm:py-3.5">
//                       Category
//                     </th>
//                     <th className="px-3 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 sm:px-4 sm:py-3.5">
//                       Cuisine
//                     </th>
//                     <th className="px-3 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 sm:px-4 sm:py-3.5">
//                       Type
//                     </th>
//                     <th className="px-3 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 sm:px-4 sm:py-3.5">
//                       Price
//                     </th>
//                     <th className="px-3 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 sm:px-4 sm:py-3.5">
//                       Prep Time
//                     </th>
//                     <th className="px-3 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 sm:px-4 sm:py-3.5">
//                       Status
//                     </th>
//                     <th className="px-3 py-3 text-right text-xs font-medium uppercase tracking-wider text-gray-500 sm:px-4 sm:py-3.5">
//                       Actions
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody className="divide-y divide-gray-200 bg-white">
//                   {currentFoods.map((food) => (
//                     <tr
//                       key={food._id}
//                       className="transition-colors hover:bg-gray-50"
//                     >
//                       <td className="px-3 py-3 sm:px-4 sm:py-4">
//                         <div className="flex items-center gap-2 sm:gap-3">
//                           {food.image ? (
//                             <img
//                               src={food.image}
//                               alt={food.itemName}
//                               className="h-10 w-10 rounded-lg border border-gray-200 object-cover sm:h-12 sm:w-12"
//                             />
//                           ) : (
//                             <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 bg-gray-100 text-xl sm:h-12 sm:w-12 sm:text-2xl">
//                               🍛
//                             </div>
//                           )}
//                           <div className="min-w-0">
//                             <p className="truncate text-sm font-medium text-gray-900 max-w-[100px] sm:max-w-[200px]">
//                               {food.itemName}
//                             </p>
//                             <p className="truncate text-xs text-gray-500 sm:text-sm max-w-[100px] sm:max-w-[200px]">
//                               {food.description}
//                             </p>
//                           </div>
//                         </div>
//                       </td>
//                       <td className="whitespace-nowrap px-3 py-3 sm:px-4 sm:py-4">
//                         <span className="inline-flex rounded-full bg-blue-50 px-2 py-0.5 text-[10px] font-medium text-blue-700 sm:px-2.5 sm:py-1 sm:text-xs">
//                           {food.category}
//                         </span>
//                       </td>
//                       <td className="whitespace-nowrap px-3 py-3 text-xs text-gray-600 sm:px-4 sm:py-4 sm:text-sm">
//                         {food.cuisine}
//                       </td>
//                       <td className="whitespace-nowrap px-3 py-3 sm:px-4 sm:py-4">
//                         <span
//                           className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-medium sm:px-2.5 sm:py-1 sm:text-xs ${
//                             food.isVeg
//                               ? "bg-green-50 text-green-700"
//                               : "bg-red-50 text-red-700"
//                           }`}
//                         >
//                           {food.isVeg ? "Veg" : "Non-Veg"}
//                         </span>
//                         {food.isRecommended && (
//                           <span className="ml-1 inline-flex rounded-full bg-blue-50 px-1.5 py-0.5 text-[10px] font-medium text-blue-700 sm:px-2.5 sm:py-1 sm:text-xs">
//                             ★
//                           </span>
//                         )}
//                       </td>
//                       <td className="whitespace-nowrap px-3 py-3 sm:px-4 sm:py-4">
//                         <div>
//                           <span className="font-semibold text-gray-900 text-sm sm:text-base">
//                             ₹{food.discountPrice}
//                           </span>
//                           {food.discountPrice < food.basePrice && (
//                             <span className="ml-1 text-xs text-gray-400 line-through sm:ml-2 sm:text-sm">
//                               ₹{food.basePrice}
//                             </span>
//                           )}
//                           <div className="text-[10px] text-gray-500 sm:text-xs">
//                             GST {food.gst}%
//                           </div>
//                         </div>
//                       </td>
//                       <td className="whitespace-nowrap px-3 py-3 text-xs text-gray-600 sm:px-4 sm:py-4 sm:text-sm">
//                         {food.preparationTime}m
//                       </td>
//                       <td className="whitespace-nowrap px-3 py-3 sm:px-4 sm:py-4">
//                         <span className="inline-flex items-center gap-1 rounded-full bg-yellow-50 px-2 py-0.5 text-[10px] font-medium text-yellow-700 sm:px-3 sm:py-1 sm:text-xs">
//                           <span className="h-1 w-1 animate-pulse rounded-full bg-yellow-400 sm:h-1.5 sm:w-1.5" />
//                           Pending
//                         </span>
//                       </td>
//                       <td className="whitespace-nowrap px-3 py-3 text-right sm:px-4 sm:py-4">
//                         <div className="flex items-center justify-end gap-1">
//                           <button
//                             onClick={() => handleViewDetails(food)}
//                             className="rounded-lg p-1.5 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600 sm:p-2"
//                             title="View Details"
//                           >
//                             <FiEye className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
//                           </button>
//                           <button
//                             onClick={() => handleApprove(food._id)}
//                             disabled={foodActionLoadingIds[food._id]}
//                             className="rounded-lg bg-green-50 p-1.5 text-green-600 transition-colors hover:bg-green-100 disabled:cursor-not-allowed disabled:opacity-50 sm:p-2"
//                             title="Approve"
//                           >
//                             {foodActionLoadingIds[food._id] ? (
//                               <div className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-green-600 border-t-transparent sm:h-4 sm:w-4" />
//                             ) : (
//                               <FiCheckCircle className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
//                             )}
//                           </button>
//                           <button
//                             onClick={() => handleReject(food._id)}
//                             className="rounded-lg bg-red-50 p-1.5 text-red-600 transition-colors hover:bg-red-100 sm:p-2"
//                             title="Reject"
//                           >
//                             <FiXCircle className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
//                           </button>
//                         </div>
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>

//             {/* Pagination */}
//             {filteredFoods.length > itemsPerPage && (
//               <div className="flex flex-col items-center justify-between gap-2 border-t bg-gray-50 px-3 py-3 sm:flex-row sm:gap-0 sm:px-4 sm:py-3">
//                 <p className="text-xs text-gray-500 sm:text-sm">
//                   Showing {startIndex + 1} to {endIndex} of {filteredFoods.length}{" "}
//                   items
//                 </p>
//                 <div className="flex items-center gap-2">
//                   <button
//                     onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
//                     disabled={currentPage === 1}
//                     className="rounded-lg border bg-white px-2.5 py-1 text-xs transition-colors hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50 sm:px-3 sm:py-1.5 sm:text-sm"
//                   >
//                     <FiChevronLeft className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
//                   </button>
//                   <span className="text-xs text-gray-600 sm:text-sm">
//                     Page {currentPage} of {totalPages}
//                   </span>
//                   <button
//                     onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
//                     disabled={currentPage === totalPages}
//                     className="rounded-lg border bg-white px-2.5 py-1 text-xs transition-colors hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50 sm:px-3 sm:py-1.5 sm:text-sm"
//                   >
//                     <FiChevronRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
//                   </button>
//                 </div>
//               </div>
//             )}
//           </div>

//           {/* ============================================
//           MOBILE VIEW
//           ============================================ */}
//           <div className="md:hidden">
//             {viewMode === "table" ? (
//               // Mobile Table View (Compact)
//               <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
//                 <div className="divide-y divide-gray-100">
//                   {currentFoods.map((food) => {
//                     const isExpanded = expandedId === food._id;
//                     return (
//                       <div key={food._id} className="p-3">
//                         <div
//                           className="flex cursor-pointer items-start gap-3"
//                           onClick={() =>
//                             setExpandedId(isExpanded ? null : food._id)
//                           }
//                         >
//                           {food.image ? (
//                             <img
//                               src={food.image}
//                               alt={food.itemName}
//                               className="h-12 w-12 flex-shrink-0 rounded-lg border border-gray-200 object-cover"
//                             />
//                           ) : (
//                             <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg border border-gray-200 bg-gray-100 text-xl">
//                               🍛
//                             </div>
//                           )}
//                           <div className="min-w-0 flex-1">
//                             <div className="flex items-start justify-between gap-2">
//                               <div className="min-w-0 flex-1">
//                                 <h3 className="truncate text-sm font-medium text-gray-900">
//                                   {food.itemName}
//                                 </h3>
//                                 <p className="truncate text-xs text-gray-500">
//                                   {food.category} • {food.cuisine}
//                                 </p>
//                               </div>
//                               <FiChevronDown
//                                 className={`h-5 w-5 flex-shrink-0 text-gray-400 transition-transform duration-200 ${
//                                   isExpanded ? "rotate-180" : ""
//                                 }`}
//                               />
//                             </div>
//                             <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
//                               <span
//                                 className={`inline-flex rounded-full px-1.5 py-0.5 text-[10px] font-medium ${
//                                   food.isVeg
//                                     ? "bg-green-50 text-green-700"
//                                     : "bg-red-50 text-red-700"
//                                 }`}
//                               >
//                                 {food.isVeg ? "Veg" : "Non-Veg"}
//                               </span>
//                               <span className="inline-flex items-center gap-1 rounded-full bg-yellow-50 px-1.5 py-0.5 text-[10px] font-medium text-yellow-700">
//                                 <span className="h-1 w-1 animate-pulse rounded-full bg-yellow-400" />
//                                 Pending
//                               </span>
//                               {food.isRecommended && (
//                                 <span className="inline-flex rounded-full bg-blue-50 px-1.5 py-0.5 text-[10px] font-medium text-blue-700">
//                                   ★
//                                 </span>
//                               )}
//                               <span className="font-semibold text-green-600 text-sm">
//                                 ₹{food.discountPrice}
//                               </span>
//                             </div>
//                           </div>
//                         </div>

//                         {isExpanded && (
//                           <div className="mt-3 space-y-2 border-t border-gray-100 pt-3">
//                             <div className="grid grid-cols-2 gap-1.5 text-xs">
//                               <div>
//                                 <p className="text-[10px] text-gray-500">
//                                   Description
//                                 </p>
//                                 <p className="text-gray-700 line-clamp-2">
//                                   {food.description}
//                                 </p>
//                               </div>
//                               <div>
//                                 <p className="text-[10px] text-gray-500">
//                                   Prep Time
//                                 </p>
//                                 <p className="text-gray-900">
//                                   {food.preparationTime}m
//                                 </p>
//                               </div>
//                               <div>
//                                 <p className="text-[10px] text-gray-500">
//                                   Base Price
//                                 </p>
//                                 <p className="text-gray-400 line-through">
//                                   ₹{food.basePrice}
//                                 </p>
//                               </div>
//                               <div>
//                                 <p className="text-[10px] text-gray-500">GST</p>
//                                 <p className="text-gray-900">{food.gst}%</p>
//                               </div>
//                             </div>

//                             <div className="flex gap-2 pt-1">
//                               <button
//                                 onClick={(e) => {
//                                   e.stopPropagation();
//                                   handleViewDetails(food);
//                                 }}
//                                 className="flex-1 rounded-lg bg-blue-50 px-3 py-2 text-xs font-medium text-blue-600 transition-colors hover:bg-blue-100"
//                               >
//                                 View Details
//                               </button>
//                               <button
//                                 onClick={(e) => {
//                                   e.stopPropagation();
//                                   handleApprove(food._id);
//                                 }}
//                                 disabled={foodActionLoadingIds[food._id]}
//                                 className="flex-1 rounded-lg bg-green-600 px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-green-700 disabled:opacity-50"
//                               >
//                                 {foodActionLoadingIds[food._id]
//                                   ? "..."
//                                   : "Approve"}
//                               </button>
//                               <button
//                                 onClick={(e) => {
//                                   e.stopPropagation();
//                                   handleReject(food._id);
//                                 }}
//                                 className="flex-1 rounded-lg bg-red-600 px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-red-700"
//                               >
//                                 Reject
//                               </button>
//                             </div>
//                           </div>
//                         )}
//                       </div>
//                     );
//                   })}
//                 </div>

//                 {/* Mobile Pagination */}
//                 {filteredFoods.length > itemsPerPage && (
//                   <div className="flex items-center justify-between border-t border-gray-100 bg-gray-50 px-3 py-2.5">
//                     <p className="text-xs text-gray-500">
//                       {startIndex + 1}-{endIndex} of {filteredFoods.length}
//                     </p>
//                     <div className="flex items-center gap-2">
//                       <button
//                         onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
//                         disabled={currentPage === 1}
//                         className="rounded-lg border bg-white px-2.5 py-1 text-xs transition-colors hover:bg-gray-50 disabled:opacity-50"
//                       >
//                         <FiChevronLeft className="h-3.5 w-3.5" />
//                       </button>
//                       <span className="text-xs text-gray-600">
//                         {currentPage}/{totalPages}
//                       </span>
//                       <button
//                         onClick={() =>
//                           setCurrentPage((p) => Math.min(p + 1, totalPages))
//                         }
//                         disabled={currentPage === totalPages}
//                         className="rounded-lg border bg-white px-2.5 py-1 text-xs transition-colors hover:bg-gray-50 disabled:opacity-50"
//                       >
//                         <FiChevronRight className="h-3.5 w-3.5" />
//                       </button>
//                     </div>
//                   </div>
//                 )}
//               </div>
//             ) : (
//               // Mobile Grid View
//               <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
//                 {currentFoods.map((food) => (
//                   <div
//                     key={food._id}
//                     className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm"
//                   >
//                     <div className="relative h-32 w-full bg-gray-100">
//                       {food.image ? (
//                         <img
//                           src={food.image}
//                           alt={food.itemName}
//                           className="h-full w-full object-cover"
//                         />
//                       ) : (
//                         <div className="flex h-full w-full items-center justify-center text-4xl">
//                           🍛
//                         </div>
//                       )}
//                       <div className="absolute right-2 top-2 rounded-full bg-yellow-50 px-2 py-0.5 text-[10px] font-medium text-yellow-700 shadow-sm">
//                         <span className="mr-1 inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-yellow-400" />
//                         Pending
//                       </div>
//                     </div>

//                     <div className="p-3">
//                       <h3 className="truncate font-medium text-gray-900 text-sm">
//                         {food.itemName}
//                       </h3>
//                       <p className="truncate text-xs text-gray-500">
//                         {food.category} • {food.cuisine}
//                       </p>

//                       <div className="mt-2 flex flex-wrap items-center gap-1.5">
//                         <span
//                           className={`inline-flex rounded-full px-1.5 py-0.5 text-[10px] font-medium ${
//                             food.isVeg
//                               ? "bg-green-50 text-green-700"
//                               : "bg-red-50 text-red-700"
//                           }`}
//                         >
//                           {food.isVeg ? "Veg" : "Non-Veg"}
//                         </span>
//                         {food.isRecommended && (
//                           <span className="inline-flex rounded-full bg-blue-50 px-1.5 py-0.5 text-[10px] font-medium text-blue-700">
//                             ★
//                           </span>
//                         )}
//                         <span className="font-semibold text-green-600 text-sm">
//                           ₹{food.discountPrice}
//                         </span>
//                         {food.discountPrice < food.basePrice && (
//                           <span className="text-xs text-gray-400 line-through">
//                             ₹{food.basePrice}
//                           </span>
//                         )}
//                       </div>

//                       <div className="mt-3 flex gap-1.5">
//                         <button
//                           onClick={() => handleViewDetails(food)}
//                           className="flex-1 rounded-lg border border-gray-200 px-2 py-1.5 text-xs font-medium text-gray-600 transition-colors hover:bg-gray-50"
//                         >
//                           Details
//                         </button>
//                         <button
//                           onClick={() => handleApprove(food._id)}
//                           disabled={foodActionLoadingIds[food._id]}
//                           className="flex-1 rounded-lg bg-green-600 px-2 py-1.5 text-xs font-medium text-white transition-colors hover:bg-green-700 disabled:opacity-50"
//                         >
//                           {foodActionLoadingIds[food._id] ? "..." : "Approve"}
//                         </button>
//                         <button
//                           onClick={() => handleReject(food._id)}
//                           className="flex-1 rounded-lg bg-red-600 px-2 py-1.5 text-xs font-medium text-white transition-colors hover:bg-red-700"
//                         >
//                           Reject
//                         </button>
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </div>
//         </>
//       )}

//       {/* ============================================
//       DETAILS MODAL
//       ============================================ */}
//       {showDetailsModal && selectedFood && (
//         <div
//           className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 sm:p-4"
//           onClick={() => setShowDetailsModal(false)}
//         >
//           <div
//             className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white p-4 shadow-xl sm:p-6"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="mb-3 flex items-start justify-between sm:mb-4">
//               <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">
//                 Food Details
//               </h2>
//               <button
//                 onClick={() => setShowDetailsModal(false)}
//                 className="rounded-lg p-1 transition-colors hover:bg-gray-100"
//               >
//                 <FiXCircle className="h-5 w-5 text-gray-500 sm:h-6 sm:w-6" />
//               </button>
//             </div>

//             {selectedFood.image && (
//               <div className="mb-3 overflow-hidden rounded-lg sm:mb-4">
//                 <img
//                   src={selectedFood.image}
//                   alt={selectedFood.itemName}
//                   className="h-48 w-full object-cover sm:h-64"
//                 />
//               </div>
//             )}

//             <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
//               <div>
//                 <p className="text-xs text-gray-500 sm:text-sm">Item Name</p>
//                 <p className="font-medium text-gray-900 text-sm sm:text-base">
//                   {selectedFood.itemName}
//                 </p>
//               </div>
//               <div>
//                 <p className="text-xs text-gray-500 sm:text-sm">Category</p>
//                 <p className="font-medium text-gray-900 text-sm sm:text-base">
//                   {selectedFood.category}
//                 </p>
//               </div>
//               <div>
//                 <p className="text-xs text-gray-500 sm:text-sm">Cuisine</p>
//                 <p className="font-medium text-gray-900 text-sm sm:text-base">
//                   {selectedFood.cuisine}
//                 </p>
//               </div>
//               <div>
//                 <p className="text-xs text-gray-500 sm:text-sm">Food Type</p>
//                 <p className="font-medium text-gray-900 text-sm sm:text-base">
//                   {selectedFood.foodType}
//                 </p>
//               </div>
//               <div>
//                 <p className="text-xs text-gray-500 sm:text-sm">
//                   Preparation Time
//                 </p>
//                 <p className="font-medium text-gray-900 text-sm sm:text-base">
//                   {selectedFood.preparationTime} minutes
//                 </p>
//               </div>
//               <div>
//                 <p className="text-xs text-gray-500 sm:text-sm">GST</p>
//                 <p className="font-medium text-gray-900 text-sm sm:text-base">
//                   {selectedFood.gst}%
//                 </p>
//               </div>
//               <div>
//                 <p className="text-xs text-gray-500 sm:text-sm">
//                   Discount Price
//                 </p>
//                 <p className="font-bold text-green-600 text-base sm:text-lg">
//                   ₹{selectedFood.discountPrice}
//                 </p>
//               </div>
//               <div>
//                 <p className="text-xs text-gray-500 sm:text-sm">Base Price</p>
//                 <p className="font-medium text-gray-400 line-through text-sm sm:text-base">
//                   ₹{selectedFood.basePrice}
//                 </p>
//               </div>
//               <div className="sm:col-span-2">
//                 <p className="text-xs text-gray-500 sm:text-sm">Description</p>
//                 <p className="mt-0.5 text-gray-700 text-sm sm:mt-1 sm:text-base">
//                   {selectedFood.description}
//                 </p>
//               </div>
//               <div className="sm:col-span-2">
//                 <p className="text-xs text-gray-500 sm:text-sm">Status Tags</p>
//                 <div className="mt-1 flex flex-wrap gap-1.5 sm:gap-2">
//                   <span
//                     className={`rounded-full px-2 py-0.5 text-[10px] font-medium sm:px-3 sm:py-1 sm:text-xs ${
//                       selectedFood.isVeg
//                         ? "bg-green-50 text-green-700"
//                         : "bg-red-50 text-red-700"
//                     }`}
//                   >
//                     {selectedFood.isVeg ? "Veg" : "Non-Veg"}
//                   </span>
//                   {selectedFood.isRecommended && (
//                     <span className="rounded-full bg-blue-50 px-2 py-0.5 text-[10px] font-medium text-blue-700 sm:px-3 sm:py-1 sm:text-xs">
//                       Recommended
//                     </span>
//                   )}
//                   <span className="rounded-full bg-yellow-50 px-2 py-0.5 text-[10px] font-medium text-yellow-700 sm:px-3 sm:py-1 sm:text-xs">
//                     Pending
//                   </span>
//                 </div>
//               </div>
//             </div>

//             <div className="mt-4 flex flex-col gap-2 sm:mt-6 sm:flex-row sm:gap-3">
//               <button
//                 onClick={() => {
//                   handleApprove(selectedFood._id);
//                   setShowDetailsModal(false);
//                 }}
//                 disabled={foodActionLoadingIds[selectedFood._id]}
//                 className="w-full rounded-lg bg-green-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50 sm:flex-1 sm:text-base"
//               >
//                 {foodActionLoadingIds[selectedFood._id]
//                   ? "Approving..."
//                   : "Approve"}
//               </button>
//               <button
//                 onClick={() => {
//                   handleReject(selectedFood._id);
//                   setShowDetailsModal(false);
//                 }}
//                 className="w-full rounded-lg border border-red-500 px-4 py-2.5 text-sm font-semibold text-red-500 transition-colors hover:bg-red-50 sm:flex-1 sm:text-base"
//               >
//                 Reject
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

"use client";

import usePendingFoods from "@/customHooks/foodAction/usePendingFoods";
import { useAdminStore } from "@/store/Store";
import Swal from "sweetalert2";
import { useState, useMemo } from "react";
import {
  FiRefreshCw,
  FiClock,
  FiFilter,
  FiSearch,
  FiGrid,
  FiList,
  FiXCircle,
} from "react-icons/fi";
import { MobileCardSkeleton, TableSkeleton } from "./Skeletons";
import { EmptyState } from "./EmptyState";
import { DesktopTableView } from "./DesktopTableView";
import { DetailsModal } from "./DetailsModal";
import { MobileView } from "./MobileView";

// Components

export default function PendingFoodsPage() {
  const { foods, loading, error, refetch } = usePendingFoods();
  const approveFood = useAdminStore((state) => state.approveFood);
  const foodActionLoadingIds = useAdminStore(
    (state) => state.foodActionLoadingIds,
  );

  // State
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");
  const [selectedFood, setSelectedFood] = useState(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<"table" | "grid">("table");
  const itemsPerPage = 10;

  // Get unique categories
  const categories = useMemo(
    () => ["all", ...new Set(foods.map((food) => food.category))],
    [foods],
  );

  // Filter foods
  const filteredFoods = useMemo(() => {
    return foods.filter((food) => {
      const matchesSearch =
        food.itemName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        food.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        food.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        food.cuisine.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesCategory =
        filterCategory === "all" || food.category === filterCategory;

      return matchesSearch && matchesCategory;
    });
  }, [foods, searchTerm, filterCategory]);

  // Pagination
  const totalPages = Math.ceil(filteredFoods.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, filteredFoods.length);
  const currentFoods = filteredFoods.slice(startIndex, endIndex);

  // Handlers
  const handleApprove = async (foodId: string) => {
    try {
      await approveFood(foodId, "approved");
      await Swal.fire({
        icon: "success",
        title: "Food Approved",
        text: "Food has been approved successfully.",
        timer: 1500,
        showConfirmButton: false,
      });
    } catch (error: any) {
      await Swal.fire({
        icon: "error",
        title: "Approval Failed",
        text: error.response?.data?.message || "Failed to approve food",
      });
    }
  };

  const handleReject = async (foodId: string) => {
    const result = await Swal.fire({
      title: "Reject Food?",
      text: "Are you sure you want to reject this food item?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc2626",
      cancelButtonColor: "#6b7280",
      confirmButtonText: "Yes, reject it",
      cancelButtonText: "Cancel",
    });

    if (result.isConfirmed) {
      try {
        await approveFood(foodId, "rejected", "Food rejected by admin");

        await Swal.fire({
          icon: "success",
          title: "Food Rejected",
          text: "Food has been rejected successfully.",
          timer: 1500,
          showConfirmButton: false,
        });
      } catch (error: any) {
        await Swal.fire({
          icon: "error",
          title: "Rejection Failed",
          text: error.response?.data?.message || "Failed to reject food",
        });
      }
    }
  };

  const handleViewDetails = (food: any) => {
    setSelectedFood(food);
    setShowDetailsModal(true);
  };

  const handleClearFilters = () => {
    setSearchTerm("");
    setFilterCategory("all");
    setCurrentPage(1);
  };

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 p-3 sm:p-4 md:p-6">
        <div className="mb-4 sm:mb-6 md:mb-8">
          <div className="flex flex-col items-start justify-between gap-3 md:flex-row md:items-center">
            <div>
              <div className="h-7 w-32 animate-pulse rounded bg-gray-200 sm:h-9 sm:w-44" />
              <div className="mt-1 h-3 w-40 animate-pulse rounded bg-gray-200 sm:h-4 sm:w-56" />
            </div>
          </div>
        </div>

        <div className="mb-4 flex flex-col gap-3 sm:mb-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 max-w-md">
            <div className="h-10 w-full animate-pulse rounded-lg bg-gray-200 sm:h-11" />
          </div>
          <div className="flex items-center gap-2">
            <div className="h-4 w-4 animate-pulse rounded bg-gray-200" />
            <div className="h-10 w-32 animate-pulse rounded-lg bg-gray-200 sm:h-11 sm:w-40" />
          </div>
        </div>

        <div className="hidden md:block">
          <TableSkeleton />
        </div>

        <div className="md:hidden">
          <div className="rounded-xl border border-gray-200 bg-white shadow-sm">
            {Array.from({ length: 4 }).map((_, i) => (
              <MobileCardSkeleton key={i} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="flex min-h-[calc(100vh-200px)] items-center justify-center p-4">
        <div className="text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-100 text-red-500 sm:h-16 sm:w-16">
            <FiXCircle className="h-6 w-6 sm:h-8 sm:w-8" />
          </div>
          <p className="text-sm text-red-500 sm:text-base">{error}</p>
          <button
            onClick={refetch}
            className="mt-4 inline-flex items-center gap-2 rounded-lg bg-orange-500 px-4 py-2 text-sm text-white transition-colors hover:bg-orange-600 sm:px-5 sm:py-2.5 sm:text-base"
          >
            <FiRefreshCw className="h-4 w-4" />
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-3 sm:p-4 md:p-6">
      {/* Page Header */}
      <div className="mb-4 sm:mb-6 md:mb-8">
        <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center sm:gap-4">
          <div>
            <h1 className="text-xl font-bold text-gray-900 sm:text-2xl md:text-3xl">
              Pending Foods
            </h1>
            <p className="mt-0.5 text-xs text-gray-500 sm:mt-1 sm:text-sm">
              Review and manage food items waiting for approval
            </p>
          </div>

          <div className="flex w-full items-center gap-2 sm:w-auto sm:gap-3">
            <div className="flex flex-1 items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-1.5 shadow-sm sm:flex-none sm:gap-2 sm:px-4 sm:py-2">
              <FiClock className="h-3.5 w-3.5 text-yellow-500 sm:h-4 sm:w-4" />
              <span className="text-xs font-medium text-gray-700 sm:text-sm">
                {foods.length} Pending
              </span>
            </div>

            <button
              onClick={refetch}
              className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs shadow-sm transition-colors hover:bg-gray-50 sm:gap-2 sm:px-4 sm:py-2 sm:text-sm"
            >
              <FiRefreshCw className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              <span className="hidden xs:inline">Refresh</span>
            </button>

            <button
              onClick={() =>
                setViewMode(viewMode === "table" ? "grid" : "table")
              }
              className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-2.5 py-1.5 text-xs shadow-sm transition-colors hover:bg-gray-50 md:hidden sm:px-3 sm:py-2"
            >
              {viewMode === "table" ? (
                <FiGrid className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              ) : (
                <FiList className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="mb-4 flex flex-col gap-3 sm:mb-6 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
        <div className="relative flex-1 max-w-full sm:max-w-md">
          <FiSearch className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-gray-400 sm:left-3 sm:h-4 sm:w-4" />
          <input
            type="text"
            placeholder="Search by name, category, cuisine..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full rounded-lg border border-gray-200 bg-white py-2 pl-8 pr-3 text-xs focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-200 transition-all sm:py-2.5 sm:pl-10 sm:pr-4 sm:text-sm"
          />
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <FiFilter className="h-3.5 w-3.5 text-gray-400 sm:h-4 sm:w-4" />
          <select
            value={filterCategory}
            onChange={(e) => {
              setFilterCategory(e.target.value);
              setCurrentPage(1);
            }}
            className="max-w-[140px] rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-200 transition-all sm:max-w-none sm:px-4 sm:py-2.5 sm:text-sm"
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category === "all" ? "All Categories" : category}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Content */}
      {filteredFoods.length === 0 ? (
        <EmptyState
          searchTerm={searchTerm}
          filterCategory={filterCategory}
          onClearFilters={handleClearFilters}
        />
      ) : (
        <>
          <DesktopTableView
            foods={currentFoods}
            onViewDetails={handleViewDetails}
            onApprove={handleApprove}
            onReject={handleReject}
            loadingIds={foodActionLoadingIds}
            startIndex={startIndex}
            endIndex={endIndex}
            totalItems={filteredFoods.length}
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
            itemsPerPage={itemsPerPage}
          />

          <MobileView
            foods={currentFoods}
            viewMode={viewMode}
            expandedId={expandedId}
            onToggleExpand={setExpandedId}
            onViewDetails={handleViewDetails}
            onApprove={handleApprove}
            onReject={handleReject}
            loadingIds={foodActionLoadingIds}
            startIndex={startIndex}
            endIndex={endIndex}
            totalItems={filteredFoods.length}
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </>
      )}

      {/* Details Modal */}
      {showDetailsModal && selectedFood && (
        <DetailsModal
          food={selectedFood}
          onClose={() => setShowDetailsModal(false)}
          onApprove={handleApprove}
          onReject={handleReject}
          isLoading={foodActionLoadingIds[selectedFood._id]}
        />
      )}
    </div>
  );
}
