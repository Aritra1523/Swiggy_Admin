import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface StatCardProps {
  label: string;
  value: number;
  loading: boolean;
  href: string;
  icon: React.ElementType;
  color: string;
}

export function StatCard({
  label,
  value,
  loading,
  href,
  icon: Icon,
  color,
}: StatCardProps) {
  return (
    <Link
      href={href}
      className="group relative overflow-hidden rounded-2xl border border-gray-100 bg-white p-4 sm:p-6 shadow-sm transition-all duration-300 hover:shadow-lg hover:border-gray-200 hover:-translate-y-0.5"
    >
      <div className="flex items-start justify-between">
        <div className="space-y-1 sm:space-y-2">
          <p className="text-xs sm:text-sm font-medium text-gray-500">{label}</p>
          <p className="text-2xl sm:text-3xl font-bold text-gray-900">
            {loading ? "…" : value}
          </p>
        </div>
        <div className={`rounded-xl p-2 sm:p-3 ${color}`}>
          <Icon className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
        </div>
      </div>
      <div className="mt-3 sm:mt-4 flex items-center text-xs font-medium text-gray-400 group-hover:text-orange-600 transition-colors">
        <span>View details</span>
        <ChevronRight className="ml-1 h-3 w-3 transition-transform group-hover:translate-x-1" />
      </div>
      <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r from-orange-500 to-orange-600 transition-all duration-300 group-hover:w-full" />
    </Link>
  );
}