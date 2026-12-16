"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { 
  LayoutDashboard, 
  Package, 
  PlusCircle, 
  ShoppingBag, 
  Users, 
  Layers, 
  Sliders, 
  Settings, 
  ExternalLink,
  ChevronRight,
  LogOut,
  Sparkles
} from "lucide-react";
import { auth } from "@/lib/firebase";
import { signOut } from "firebase/auth";
import { useAuth } from "@/context/AuthContext";
import LogoutConfirmModal from "@/components/LogoutConfirmModal";

export default function AdminSidebar({ isMobileOpen, setIsMobileOpen }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user } = useAuth();
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [logoutLoading, setLogoutLoading] = useState(false);

  const handleAdminLogout = async () => {
    setLogoutLoading(true);
    try {
      await signOut(auth);
      router.push("/login");
    } catch (err) {
      console.error("Admin logout error:", err);
    } finally {
      setLogoutLoading(false);
      setShowLogoutModal(false);
    }
  };

  const navigation = [
    { name: "Dashboard", href: "/admin", icon: LayoutDashboard, exact: true },
    { name: "Categories", href: "/admin/categories", icon: Layers },
    { name: "Products & Inventory", href: "/admin/products", icon: Package },
    { name: "Add New Product", href: "/admin/products/new", icon: PlusCircle, highlight: true },
    { name: "Orders", href: "/admin/orders", icon: ShoppingBag },
    { name: "Customers", href: "/admin/customers", icon: Users },
    { name: "Banners & Offers", href: "/admin/banners", icon: Sliders },
    { name: "Store Settings", href: "/admin/settings", icon: Settings },
  ];

  const marketplaceNav = [
    { name: "Product Approvals", href: "/admin/approvals", icon: Sparkles, badge: "Review Queue", badgeColor: "bg-amber-100 text-amber-900 border-amber-300" },
    { name: "Artisans & Sellers", href: "/admin/vendors", icon: Users },
    { name: "Marketplace Commissions", href: "/admin/commissions", icon: Sliders },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isMobileOpen && (
        <div 
          className="fixed inset-0 bg-stone-900/50 backdrop-blur-xs z-40 lg:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Sidebar Container - Clean Simple Modern Theme */}
      <aside className={`
        fixed top-0 bottom-0 left-0 z-50 w-72 bg-white text-stone-800 flex flex-col transition-transform duration-300 ease-in-out border-r border-stone-200 shadow-sm
        ${isMobileOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0
      `}>
        {/* Brand Header */}
        <div className="p-5 border-b border-stone-100 flex items-center justify-between bg-stone-50/50">
          <Link href="/admin" className="flex items-center gap-3 group">
            <div className="w-11 h-11 rounded-2xl bg-white border border-stone-200 p-1 flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform overflow-hidden">
              <img 
                src="https://ik.imagekit.io/rainbowartz/Rainbow/rainbowLogo.png" 
                alt="Rainbow Art & Craft" 
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-serif font-bold text-base text-stone-900 tracking-tight">Rainbow Art</span>
                <span className="text-[9px] font-sans font-extrabold uppercase px-1.5 py-0.5 rounded-md bg-amber-100 text-amber-800 border border-amber-300 tracking-wider">
                  Admin
                </span>
              </div>
              <p className="text-[11px] text-stone-500 font-medium">Art &amp; Craft Studio Hub</p>
            </div>
          </Link>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 overflow-y-auto px-3.5 py-5 space-y-1 custom-scrollbar">
          <div className="text-[10px] font-bold text-stone-400 uppercase tracking-wider px-3 mb-2">
            Studio Management
          </div>

          {navigation.map((item) => {
            const Icon = item.icon;
            const isActive = item.exact 
              ? pathname === item.href 
              : pathname.startsWith(item.href) && (item.href !== "/admin" || pathname === "/admin");

            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsMobileOpen(false)}
                className={`
                  flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all group
                  ${isActive 
                    ? "bg-amber-50 text-amber-950 font-bold border-l-4 border-[#F6C41E] shadow-2xs" 
                    : item.highlight
                    ? "text-amber-800 bg-amber-50/60 hover:bg-amber-100/70 border border-amber-200"
                    : "text-stone-600 hover:bg-stone-100/80 hover:text-stone-950"}
                `}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 transition-transform group-hover:scale-110 ${
                    isActive 
                      ? "text-[#D97706]" 
                      : item.highlight 
                      ? "text-[#D97706]" 
                      : "text-stone-400 group-hover:text-stone-700"
                  }`} />
                  <span>{item.name}</span>
                </div>

                <div className="flex items-center gap-1.5">
                  {item.highlight && !isActive && (
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F6C41E]"></span>
                  )}
                  {isActive && <ChevronRight className="w-3.5 h-3.5 text-[#D97706]" />}
                </div>
              </Link>
            );
          })}

          {/* Flipkart Multi-Vendor Marketplace Engine Section */}
          <div className="pt-5 mt-4 border-t border-stone-100">
            <div className="flex items-center justify-between px-3 mb-2">
              <span className="text-[10px] font-bold text-amber-700 uppercase tracking-wider">
                Multi-Vendor Marketplace
              </span>
              <span className="text-[9px] font-bold bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded border border-amber-200">
                Flipkart Model
              </span>
            </div>

            {marketplaceNav.map((item) => {
              const Icon = item.icon;
              const isActive = pathname.startsWith(item.href);

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsMobileOpen(false)}
                  className={`
                    flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all group mb-1
                    ${isActive 
                      ? "bg-amber-50 text-amber-950 font-bold border-l-4 border-[#F6C41E] shadow-2xs" 
                      : "text-stone-600 hover:bg-stone-100/80 hover:text-stone-950"}
                  `}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`w-4 h-4 transition-transform group-hover:scale-110 ${
                      isActive ? "text-[#D97706]" : "text-stone-400 group-hover:text-amber-600"
                    }`} />
                    <span>{item.name}</span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {item.badge && (
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${item.badgeColor}`}>
                        {item.badge}
                      </span>
                    )}
                    {isActive && <ChevronRight className="w-3.5 h-3.5 text-[#D97706]" />}
                  </div>
                </Link>
              );
            })}

            {/* Direct Link to Seller Hub */}
            <Link
              href="/vendor"
              className="flex items-center justify-between px-3.5 py-2 rounded-xl text-xs font-semibold text-stone-600 hover:bg-amber-50/70 hover:text-amber-950 transition-all border border-dashed border-stone-300 mt-2"
            >
              <div className="flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <span>Open Vendor Portal</span>
              </div>
              <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
            </Link>
          </div>

          <div className="pt-5 mt-4 border-t border-stone-100">
            <div className="text-[10px] font-bold text-stone-400 uppercase tracking-wider px-3 mb-2">
              Storefront Preview
            </div>
            <Link
              href="/"
              target="_blank"
              className="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-medium text-stone-600 hover:bg-stone-50 hover:text-stone-950 transition-all border border-stone-200 bg-stone-50/50"
            >
              <div className="flex items-center gap-2.5">
                <ExternalLink className="w-4 h-4 text-[#D97706]" />
                <span>Visit Live Store</span>
              </div>
              <span className="text-[10px] font-bold text-amber-800 bg-amber-100/70 px-2 py-0.5 rounded-full border border-amber-200">
                Live
              </span>
            </Link>
          </div>
        </nav>

        {/* Admin User Footer Card */}
        <div className="p-4 border-t border-stone-200 bg-stone-50">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-amber-500 to-amber-600 flex items-center justify-center text-xs font-bold text-stone-950 shadow-xs shrink-0">
                RA
              </div>
              <div className="text-left leading-tight min-w-0">
                <p className="text-xs font-bold text-stone-900 truncate">{user?.displayName || "Studio Admin"}</p>
                <p className="text-[11px] text-stone-500 truncate max-w-[140px]">{user?.email || "admin@rainbowart.in"}</p>
              </div>
            </div>
            <button 
              type="button"
              onClick={() => setShowLogoutModal(true)} 
              title="Logout from Admin"
              className="p-2 rounded-xl text-stone-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer shrink-0"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Admin Logout Confirmation Modal */}
      <LogoutConfirmModal
        isOpen={showLogoutModal}
        onClose={() => setShowLogoutModal(false)}
        onConfirm={handleAdminLogout}
        loading={logoutLoading}
        userName={user?.displayName || "Studio Admin"}
        isAdmin={true}
      />
    </>
  );
}
