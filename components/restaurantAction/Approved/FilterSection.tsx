// import React, { useState, useRef, useEffect } from 'react';

// interface StatusOption {
//   value: string;
//   label: string;
//   icon: React.ReactNode;
//   color?: string;
// }

// interface FilterSectionProps {
//   searchTerm: string;
//   setSearchTerm: (value: string) => void;
//   filterStatus: string;
//   setFilterStatus: (value: string) => void;
//   statusOptions: StatusOption[];
//   onRefresh: () => void;
// }

// const FilterSection: React.FC<FilterSectionProps> = ({
//   searchTerm,
//   setSearchTerm,
//   filterStatus,
//   setFilterStatus,
//   statusOptions,
//   onRefresh,
// }) => {
//   const [isDropdownOpen, setIsDropdownOpen] = useState(false);
//   const dropdownRef = useRef<HTMLDivElement>(null);

//   useEffect(() => {
//     const handleClickOutside = (event: MouseEvent) => {
//       if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
//         setIsDropdownOpen(false);
//       }
//     };
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   const getCurrentStatusLabel = () => {
//     const option = statusOptions.find(opt => opt.value === filterStatus);
//     return option ? option.label : "All applications";
//   };

//   const getCurrentStatusIcon = () => {
//     const option = statusOptions.find(opt => opt.value === filterStatus);
//     return option ? option.icon : null;
//   };

//   return (
//     <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
//       <div className="flex flex-1 items-center gap-4">
//         <div className="relative flex-1 sm:max-w-xs">
//           <input
//             type="text"
//             placeholder="Search restaurant or owner"
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//             className="w-full rounded-lg border border-gray-300 px-4 py-2 pl-10 text-sm focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
//           />
//           <svg
//             className="absolute left-3 top-2.5 h-4 w-4 text-gray-400"
//             fill="none"
//             stroke="currentColor"
//             viewBox="0 0 24 24"
//           >
//             <path
//               strokeLinecap="round"
//               strokeLinejoin="round"
//               strokeWidth={2}
//               d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
//             />
//           </svg>
//         </div>
        
//         <div className="relative" ref={dropdownRef}>
//           <button
//             type="button"
//             onClick={() => setIsDropdownOpen(!isDropdownOpen)}
//             className="flex min-w-[180px] items-center justify-between rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
//           >
//             <span className="flex items-center gap-2">
//               <span className="flex items-center">{getCurrentStatusIcon()}</span>
//               <span>{getCurrentStatusLabel()}</span>
//             </span>
//             <svg
//               className={`h-4 w-4 text-gray-400 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`}
//               fill="none"
//               stroke="currentColor"
//               viewBox="0 0 24 24"
//             >
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
//             </svg>
//           </button>

//           {isDropdownOpen && (
//             <div className="absolute left-0 right-0 z-10 mt-1 rounded-lg border border-gray-200 bg-white py-1 shadow-lg">
//               {statusOptions.map((option) => (
//                 <button
//                   key={option.value}
//                   onClick={() => {
//                     setFilterStatus(option.value);
//                     setIsDropdownOpen(false);
//                   }}
//                   className={`flex w-full items-center gap-2 px-4 py-2 text-sm hover:bg-gray-50 ${
//                     filterStatus === option.value ? "bg-orange-50" : ""
//                   }`}
//                 >
//                   <span className="flex items-center">{option.icon}</span>
//                   <span className={option.color || ""}>{option.label}</span>
//                   {filterStatus === option.value && (
//                     <svg className="ml-auto h-4 w-4 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
//                     </svg>
//                   )}
//                 </button>
//               ))}
//             </div>
//           )}
//         </div>
//       </div>
      
//       <button
//         onClick={onRefresh}
//         className="flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
//       >
//         <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
//         </svg>
//         Refresh
//       </button>
//     </div>
//   );
// };

// export default FilterSection;


import React, { useState, useRef, useEffect } from 'react';

interface StatusOption {
  value: string;
  label: string;
  icon: React.ReactNode;
  color?: string;
}

interface FilterSectionProps {
  searchTerm: string;
  setSearchTerm: (value: string) => void;
  filterStatus: string;
  setFilterStatus: (value: string) => void;
  statusOptions: StatusOption[];
  onRefresh: () => void;
  loading?: boolean;
}

const FilterSection: React.FC<FilterSectionProps> = ({
  searchTerm,
  setSearchTerm,
  filterStatus,
  setFilterStatus,
  statusOptions,
  onRefresh,
  loading = false,
}) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const getCurrentStatusLabel = () => {
    const option = statusOptions.find(opt => opt.value === filterStatus);
    return option ? option.label : "All applications";
  };

  const getCurrentStatusIcon = () => {
    const option = statusOptions.find(opt => opt.value === filterStatus);
    return option ? option.icon : null;
  };

  return (
    <div className="mb-4 sm:mb-6 flex flex-col gap-3 sm:gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-col xs:flex-row flex-1 items-stretch xs:items-center gap-3 xs:gap-4">
        <div className="relative flex-1 min-w-[150px]">
          {loading ? (
            <div className="h-10 w-full bg-gray-200 rounded-lg animate-pulse" />
          ) : (
            <>
              <input
                type="text"
                placeholder="Search restaurant or owner"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-3 sm:px-4 py-2 pl-8 sm:pl-10 text-sm focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
              />
              <svg
                className="absolute left-2 sm:left-3 top-2.5 h-4 w-4 text-gray-400"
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
            </>
          )}
        </div>
        
        <div className="relative flex-1 xs:flex-none" ref={dropdownRef}>
          {loading ? (
            <div className="h-10 w-full xs:w-[180px] bg-gray-200 rounded-lg animate-pulse" />
          ) : (
            <button
              type="button"
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex w-full xs:w-[180px] items-center justify-between rounded-lg border border-gray-300 bg-white px-3 sm:px-4 py-2 text-sm focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
            >
              <span className="flex items-center gap-1.5 sm:gap-2 truncate">
                <span className="flex items-center flex-shrink-0">{getCurrentStatusIcon()}</span>
                <span className="truncate">{getCurrentStatusLabel()}</span>
              </span>
              <svg
                className={`h-4 w-4 text-gray-400 transition-transform flex-shrink-0 ${isDropdownOpen ? 'rotate-180' : ''}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          )}

          {isDropdownOpen && !loading && (
            <div className="absolute left-0 right-0 z-10 mt-1 rounded-lg border border-gray-200 bg-white py-1 shadow-lg">
              {statusOptions.map((option) => (
                <button
                  key={option.value}
                  onClick={() => {
                    setFilterStatus(option.value);
                    setIsDropdownOpen(false);
                  }}
                  className={`flex w-full items-center gap-2 px-3 sm:px-4 py-2 text-sm hover:bg-gray-50 ${
                    filterStatus === option.value ? "bg-orange-50" : ""
                  }`}
                >
                  <span className="flex items-center flex-shrink-0">{option.icon}</span>
                  <span className={`${option.color || ""} truncate`}>{option.label}</span>
                  {filterStatus === option.value && (
                    <svg className="ml-auto h-4 w-4 text-orange-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
      
      {loading ? (
        <div className="h-10 w-20 sm:w-24 bg-gray-200 rounded-lg animate-pulse flex-shrink-0" />
      ) : (
        <button
          onClick={onRefresh}
          className="flex items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-3 sm:px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 flex-shrink-0"
        >
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          <span className="hidden xs:inline">Refresh</span>
        </button>
      )}
    </div>
  );
};

export default FilterSection;