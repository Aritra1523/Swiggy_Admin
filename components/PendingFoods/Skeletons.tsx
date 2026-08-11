export function TableRowSkeleton() {
  return (
    <tr className="animate-pulse">
      <td className="px-3 py-3 sm:px-4 sm:py-4">
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="h-10 w-10 rounded-lg bg-gray-200 sm:h-12 sm:w-12" />
          <div className="space-y-1.5 sm:space-y-2">
            <div className="h-3.5 w-20 rounded bg-gray-200 sm:h-4 sm:w-28" />
            <div className="h-2.5 w-28 rounded bg-gray-200 sm:h-3 sm:w-40" />
          </div>
        </div>
      </td>
      <td className="px-3 py-3 sm:px-4 sm:py-4">
        <div className="h-5 w-14 rounded-full bg-gray-200 sm:w-16" />
      </td>
      <td className="px-3 py-3 sm:px-4 sm:py-4">
        <div className="h-3.5 w-12 rounded bg-gray-200 sm:h-4 sm:w-16" />
      </td>
      <td className="px-3 py-3 sm:px-4 sm:py-4">
        <div className="h-5 w-12 rounded-full bg-gray-200 sm:w-16" />
      </td>
      <td className="px-3 py-3 sm:px-4 sm:py-4">
        <div className="space-y-1">
          <div className="h-4 w-14 rounded bg-gray-200 sm:w-20" />
          <div className="h-2.5 w-8 rounded bg-gray-200 sm:w-12" />
        </div>
      </td>
      <td className="px-3 py-3 sm:px-4 sm:py-4">
        <div className="h-3.5 w-10 rounded bg-gray-200 sm:h-4 sm:w-14" />
      </td>
      <td className="px-3 py-3 sm:px-4 sm:py-4">
        <div className="h-5 w-16 rounded-full bg-gray-200 sm:w-20" />
      </td>
      <td className="px-3 py-3 sm:px-4 sm:py-4">
        <div className="flex items-center justify-end gap-1">
          <div className="h-8 w-8 rounded-lg bg-gray-200" />
          <div className="h-8 w-8 rounded-lg bg-gray-200" />
          <div className="h-8 w-8 rounded-lg bg-gray-200" />
        </div>
      </td>
    </tr>
  );
}

export function TableSkeleton() {
  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              {Array.from({ length: 8 }).map((_, i) => (
                <th key={i} className="px-3 py-3 sm:px-4 sm:py-3.5">
                  <div className="h-3 w-10 animate-pulse rounded bg-gray-200 sm:w-14" />
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {Array.from({ length: 6 }).map((_, i) => (
              <TableRowSkeleton key={i} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function MobileCardSkeleton() {
  return (
    <div className="animate-pulse border-b border-gray-100 p-4">
      <div className="flex items-center gap-3">
        <div className="h-14 w-14 rounded-lg bg-gray-200" />
        <div className="flex-1 space-y-2">
          <div className="h-4 w-28 rounded bg-gray-200" />
          <div className="h-3 w-36 rounded bg-gray-200" />
        </div>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-3.5 w-14 rounded bg-gray-200" />
        ))}
      </div>
    </div>
  );
}