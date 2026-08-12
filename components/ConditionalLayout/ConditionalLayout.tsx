"use client";

import { usePathname } from "next/navigation";
import AdminSidebar from "@/components/sidebar/Sidebar";

export default function ConditionalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const hideSidebar = pathname === "/";

  return (
    <div className="flex min-h-screen">
      {!hideSidebar && <AdminSidebar />}

      <main className={`flex-1 ${!hideSidebar ? "md:ml-64" : ""}`}>
        {children}
      </main>
    </div>
  );
}