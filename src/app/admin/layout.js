"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import AdminSidebar from "./components/AdminSidebar";
import AdminHeader from "./components/AdminHeader";
import AdminRoute from "@/components/AdminRoute";

export default function AdminLayout({ children }) {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const pathname = usePathname();


  return (
    <AdminRoute>
      <div className="min-h-screen bg-[#F8F9FA] text-stone-900 flex">
        {/* Fixed Clean Admin Sidebar */}
        <AdminSidebar isMobileOpen={isMobileOpen} setIsMobileOpen={setIsMobileOpen} />

        {/* Main Admin Content Wrapper */}
        <div className="flex-1 flex flex-col min-w-0 lg:pl-72">
          {/* Sticky Admin Header */}
          <AdminHeader setIsMobileOpen={setIsMobileOpen} />

          {/* Page Body */}
          <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
            {children}
          </main>
        </div>
      </div>
    </AdminRoute>
  );
}
