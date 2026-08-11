interface EmptyStateProps {
  searchTerm: string;
  filterCategory: string;
  onClearFilters: () => void;
}

export function EmptyState({ searchTerm, filterCategory, onClearFilters }: EmptyStateProps) {
  return (
    <div className="rounded-xl border bg-white p-8 text-center sm:p-12">
      <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-gray-100 text-3xl sm:mb-4 sm:h-20 sm:w-20 sm:text-4xl">
        🍴
      </div>
      <h2 className="text-lg font-semibold text-gray-900 sm:text-xl">
        No Pending Foods
      </h2>
      <p className="mt-1 text-xs text-gray-500 sm:text-sm">
        {searchTerm || filterCategory !== "all"
          ? "No foods match your current filters."
          : "There are currently no food items waiting for approval."}
      </p>
      {(searchTerm || filterCategory !== "all") && (
        <button
          onClick={onClearFilters}
          className="mt-3 text-xs font-medium text-orange-500 hover:text-orange-600 sm:mt-4 sm:text-sm"
        >
          Clear filters
        </button>
      )}
    </div>
  );
}