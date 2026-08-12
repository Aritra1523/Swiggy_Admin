// "use client";

// import Link from "next/link";
// import { usePathname } from "next/navigation";
// import { useState, useEffect } from "react";

// const menuItems = [
//   {
//     name: "Dashboard",
//     href: "/restaurants/dashbord",
//     icon: "▦",
//   },
//   {
//     name: "Pending Restaurants",
//     href: "/restaurants/pending",
//     icon: "◷",
//   },
//   {
//     name: "Approved Restaurants",
//     href: "/restaurants/approved",
//     icon: "✓",
//   },
//   {
//     name: "Pending Foods",
//     href: "/restaurants/pendingFoods",
//     icon: "🍴",
//   },
// ];

// export default function AdminSidebar() {
//   const pathname = usePathname();
//   const [isOpen, setIsOpen] = useState(false);
//   const [isMobile, setIsMobile] = useState(false);

//   useEffect(() => {
//     const checkMobile = () => {
//       setIsMobile(window.innerWidth < 768);
//     };
    
//     checkMobile();
//     window.addEventListener("resize", checkMobile);
    
//     return () => window.removeEventListener("resize", checkMobile);
//   }, []);

//   // Close sidebar when route changes on mobile
//   useEffect(() => {
//     if (isMobile) {
//       setIsOpen(false);
//     }
//   }, [pathname, isMobile]);

//   // Prevent body scroll when sidebar is open on mobile
//   useEffect(() => {
//     if (isOpen && isMobile) {
//       document.body.style.overflow = "hidden";
//     } else {
//       document.body.style.overflow = "unset";
//     }
//     return () => {
//       document.body.style.overflow = "unset";
//     };
//   }, [isOpen, isMobile]);

//   const toggleSidebar = () => {
//     setIsOpen(!isOpen);
//   };

//   const closeSidebar = () => {
//     setIsOpen(false);
//   };

//   return (
//     <>
//       {/* Mobile Hamburger Button - visible only on mobile */}
//       <button
//         onClick={toggleSidebar}
//         className="fixed left-4 top-4 z-50 md:hidden rounded-lg bg-white p-2 shadow-lg hover:bg-gray-50 transition-all duration-200"
//         aria-label="Toggle menu"
//       >
//         {isOpen ? (
//           <svg className="h-6 w-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//           </svg>
//         ) : (
//           <svg className="h-6 w-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
//           </svg>
//         )}
//       </button>

//       {/* Backdrop - only on mobile when sidebar is open */}
//       {isOpen && isMobile && (
//         <div
//           className="fixed inset-0 z-40 bg-black/50 transition-opacity duration-300 md:hidden"
//           onClick={closeSidebar}
//         />
//       )}

//       {/* Sidebar */}
//       <aside
//         className={`
//           fixed left-0 top-0 z-40 h-screen w-64 border-r bg-white shadow-lg
//           transition-transform duration-300 ease-in-out
//           ${isOpen ? "translate-x-0" : "-translate-x-full"}
//           md:translate-x-0
//         `}
//       >
//         {/* Logo with close button on mobile */}
//         <div className="flex h-20 items-center justify-between border-b px-6">
//           <div className="flex items-center gap-3">
//             <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 text-2xl font-bold text-white shadow-lg shadow-orange-200">
//               S
//             </div>
//             <div>
//               <h1 className="text-xl font-bold text-gray-900">Swiggy</h1>
//               <p className="text-xs text-gray-500">Admin Panel</p>
//             </div>
//           </div>

//           {/* Close button - only on mobile */}
//           {isMobile && (
//             <button
//               onClick={closeSidebar}
//               className="rounded-lg p-1.5 hover:bg-gray-100 transition-colors md:hidden"
//               aria-label="Close menu"
//             >
//               <svg className="h-6 w-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//               </svg>
//             </button>
//           )}
//         </div>

//         {/* Navigation */}
//         <nav className="px-4 py-6 h-[calc(100vh-12rem)] overflow-y-auto">
//           <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
//             Management
//           </p>

//           <div className="space-y-1">
//             {menuItems.map((item) => {
//               const isActive =
//                 pathname === item.href || pathname.startsWith(`${item.href}/`);

//               return (
//                 <Link
//                   key={item.href}
//                   href={item.href}
//                   onClick={closeSidebar}
//                   className={`
//                     group flex items-center gap-3 rounded-xl px-4 py-3
//                     text-sm font-medium transition-all duration-200
//                     ${
//                       isActive
//                         ? "bg-orange-50 text-orange-600 shadow-sm"
//                         : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
//                     }
//                   `}
//                 >
//                   <span
//                     className={`
//                       flex h-8 w-8 items-center justify-center rounded-lg
//                       transition-all duration-200
//                       ${
//                         isActive
//                           ? "bg-orange-500 text-white shadow-lg shadow-orange-200"
//                           : "bg-gray-100 text-gray-500 group-hover:bg-gray-200"
//                       }
//                     `}
//                   >
//                     {item.icon}
//                   </span>
//                   <span className="flex-1">{item.name}</span>
//                   {isActive && (
//                     <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
//                   )}
//                 </Link>
//               );
//             })}
//           </div>
//         </nav>

//         {/* Bottom - Logout */}
//         <div className="absolute bottom-0 left-0 w-full border-t bg-white/80 backdrop-blur-sm p-4">
//           <button
//             className="
//               group flex w-full items-center gap-3
//               rounded-xl px-4 py-3
//               text-sm font-medium text-gray-600
//               transition-all duration-200
//               hover:bg-red-50 hover:text-red-500
//             "
//           >
//             <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gray-100 transition-all duration-200 group-hover:bg-red-100">
//               <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
//               </svg>
//             </span>
//             Logout
//           </button>
//         </div>
//       </aside>
//     </>
//   );
// }


"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { useAdminAuthStore } from "@/store/adminAuthStore";

const menuItems = [
  {
    name: "Dashboard",
    href: "/restaurants/dashbord",
    icon: "▦",
  },
  {
    name: "Pending Restaurants",
    href: "/restaurants/pending",
    icon: "◷",
  },
  {
    name: "Approved Restaurants",
    href: "/restaurants/approved",
    icon: "✓",
  },
  {
    name: "Pending Foods",
    href: "/restaurants/pendingFoods",
    icon: "🍴",
  },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const logoutAdmin = useAdminAuthStore((state) => state.logoutAdmin);
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const handleLogout = () => {
    logoutAdmin();
    router.push("/");
  };

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener("resize", checkMobile);
    
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Close sidebar when route changes on mobile
  useEffect(() => {
    if (isMobile) {
      setIsOpen(false);
    }
  }, [pathname, isMobile]);

  // Prevent body scroll when sidebar is open on mobile
  useEffect(() => {
    if (isOpen && isMobile) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen, isMobile]);

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  const closeSidebar = () => {
    setIsOpen(false);
  };

  return (
    <>
      {/* Mobile Hamburger Button - visible only on mobile */}
      <button
        onClick={toggleSidebar}
        className="fixed left-4 top-4 z-50 md:hidden rounded-lg bg-white p-2 shadow-lg hover:bg-gray-50 transition-all duration-200"
        aria-label="Toggle menu"
      >
        {isOpen ? (
          <svg className="h-6 w-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg className="h-6 w-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        )}
      </button>

      {/* Backdrop - only on mobile when sidebar is open */}
      {isOpen && isMobile && (
        <div
          className="fixed inset-0 z-40 bg-black/50 transition-opacity duration-300 md:hidden"
          onClick={closeSidebar}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed left-0 top-0 z-40 h-screen w-64 border-r bg-white shadow-lg
          transition-transform duration-300 ease-in-out
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0
        `}
      >
        {/* Logo with close button on mobile */}
        <div className="flex h-20 items-center justify-between border-b px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 text-2xl font-bold text-white shadow-lg shadow-orange-200">
              S
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Swiggy</h1>
              <p className="text-xs text-gray-500">Admin Panel</p>
            </div>
          </div>

          {/* Close button - only on mobile */}
          {isMobile && (
            <button
              onClick={closeSidebar}
              className="rounded-lg p-1.5 hover:bg-gray-100 transition-colors md:hidden"
              aria-label="Close menu"
            >
              <svg className="h-6 w-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>

        {/* Navigation */}
        <nav className="px-4 py-6 h-[calc(100vh-12rem)] overflow-y-auto">
          <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
            Management
          </p>

          <div className="space-y-1">
            {menuItems.map((item) => {
              const isActive =
                pathname === item.href || pathname.startsWith(`${item.href}/`);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeSidebar}
                  className={`
                    group flex items-center gap-3 rounded-xl px-4 py-3
                    text-sm font-medium transition-all duration-200
                    ${
                      isActive
                        ? "bg-orange-50 text-orange-600 shadow-sm"
                        : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                    }
                  `}
                >
                  <span
                    className={`
                      flex h-8 w-8 items-center justify-center rounded-lg
                      transition-all duration-200
                      ${
                        isActive
                          ? "bg-orange-500 text-white shadow-lg shadow-orange-200"
                          : "bg-gray-100 text-gray-500 group-hover:bg-gray-200"
                      }
                    `}
                  >
                    {item.icon}
                  </span>
                  <span className="flex-1">{item.name}</span>
                  {isActive && (
                    <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
                  )}
                </Link>
              );
            })}
          </div>
        </nav>

        {/* Bottom - Logout */}
        <div className="absolute bottom-0 left-0 w-full border-t bg-white/80 backdrop-blur-sm p-4">
          <button
            onClick={handleLogout}
            className="
              group flex w-full items-center gap-3
              rounded-xl px-4 py-3
              text-sm font-medium text-gray-600
              transition-all duration-200
              hover:bg-red-50 hover:text-red-500
            "
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gray-100 transition-all duration-200 group-hover:bg-red-100">
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
            </span>
            Logout
          </button>
        </div>
      </aside>
    </>
  );
}