interface EmptyStateProps {
  type: string;
  icon: React.ElementType;
}

export function EmptyState({ type, icon: Icon }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-200 bg-gray-50 p-4 sm:p-6">
      <Icon className="h-6 w-6 sm:h-8 sm:w-8 text-gray-300" />
      <p className="mt-2 text-xs sm:text-sm font-medium text-gray-500">
        No pending {type}
      </p>
      <p className="text-[10px] sm:text-xs text-gray-400 text-center">
        All {type} have been reviewed
      </p>
    </div>
  );
}