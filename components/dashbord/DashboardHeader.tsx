export function DashboardHeader() {
  return (
    <div className="mb-4 sm:mb-6 md:mb-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
          Dashboard
        </h1>
        <p className="mt-1 text-xs sm:text-sm text-gray-500">
          Overview of your restaurant management system
        </p>
      </div>
      <div className="flex items-center gap-2 sm:gap-3 text-xs sm:text-sm text-gray-500">
        <span className="flex items-center gap-1">
          <span className="inline-block h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-green-500 animate-pulse" />
          Live
        </span>
        <span>•</span>
        <span className="hidden xs:inline">
          {new Date().toLocaleDateString("en-US", {
            weekday: "short",
            year: "numeric",
            month: "short",
            day: "numeric",
          })}
        </span>
        <span className="xs:hidden">
          {new Date().toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
          })}
        </span>
      </div>
    </div>
  );
}