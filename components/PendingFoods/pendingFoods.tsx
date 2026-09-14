"use client";

import usePendingFoods from "@/customHooks/foodAction/usePendingFoods";
import { useAdminStore } from "@/store/restaurant";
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
  const [selectedFood, setSelectedFood] = useState<any | null>(null);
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
