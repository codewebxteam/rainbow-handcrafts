"use client";

import { useState } from "react";
import VendorSidebar from "./components/VendorSidebar";
import VendorHeader from "./components/VendorHeader";
import VendorRoute from "@/components/VendorRoute";

export default function VendorLayout({ children }) {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  return (
    <VendorRoute>
      <div className="min-h-screen bg-[#F8F9FA] text-stone-900 flex">
        {/* Fixed Clean Vendor Sidebar */}
        <VendorSidebar isMobileOpen={isMobileOpen} setIsMobileOpen={setIsMobileOpen} />

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col min-w-0 lg:pl-72">
          {/* Sticky Vendor Header */}
          <VendorHeader setIsMobileOpen={setIsMobileOpen} />

          {/* Page Body */}
          <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
            {children}
          </main>
        </div>
      </div>
    </VendorRoute>
  );
}
