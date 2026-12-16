"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { 
  Search, 
  Heart, 
  ShoppingBag, 
  Menu, 
  X, 
  ChevronDown, 
  User,
  Sparkles,
  Store
} from "lucide-react";
import { useCartWishlist } from "@/context/CartWishlistContext";
import { useAuth } from "@/context/AuthContext";
import { HEADER_NAV_ITEMS, ALL_CATEGORIES_MENU } from "@/data/navigation";
import AnnouncementBar from "@/components/AnnouncementBar";
import { RainbowLogo } from "@/components/VastraLogo";

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const { cartCount, wishlist } = useCartWishlist();
  const { user } = useAuth();
  
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [categoriesDropdownOpen, setCategoriesDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setMobileMenuOpen(false);
    } else {
      router.push("/search");
    }
  };

  const accountUrl = user ? "/account" : "/login";

  return (
    <header className="w-full sticky top-0 z-50 bg-white shadow-xs select-none">
      {/* 1. Top Announcement Bar */}
      <AnnouncementBar />

      {/* 2. Main Header Row */}
      <div className="bg-white border-b border-stone-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4">
          
          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open Menu"
              className="p-1.5 rounded-lg text-stone-700 hover:bg-stone-100 cursor-pointer"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>

          {/* Logo (Left) */}
          <div className="shrink-0">
            <RainbowLogo size="default" />
          </div>

          {/* Search Bar (Center, Desktop) */}
          <form onSubmit={handleSearch} className="hidden lg:flex flex-1 max-w-xl mx-8">
            <div className="relative w-full flex items-center">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for handmade gifts, decor, crafts..."
                className="w-full bg-white border border-stone-300 hover:border-amber-400 focus:border-[#F6C41E] text-xs sm:text-sm text-stone-800 placeholder:text-stone-400 rounded-full pl-5 pr-14 py-2.5 focus:outline-none transition-all shadow-xs"
              />
              <button 
                type="submit" 
                aria-label="Search" 
                className="absolute right-1 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#F6C41E] hover:bg-[#E5B215] text-[#1E1B18] flex items-center justify-center transition-all cursor-pointer shadow-xs active:scale-95"
              >
                <Search className="w-4 h-4" />
              </button>
            </div>
          </form>

          {/* Actions: Account, Wishlist, Cart (Right) */}
          <div className="flex items-center gap-3 sm:gap-5 shrink-0 text-stone-800">
            
            {/* Become a Seller (Flipkart Multi-Vendor Hub) */}
            <Link
              href="/seller/login"
              className="flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full border border-amber-300 bg-amber-50/90 hover:bg-amber-100 text-amber-950 font-bold text-[11px] sm:text-xs transition-all shadow-2xs group shrink-0"
              title="Sell your handicrafts on Rainbow Art & Craft"
            >
              <Store className="w-3.5 h-3.5 text-amber-700 group-hover:scale-110 transition-transform" />
              <span className="hidden sm:inline">Become a Seller</span>
              <span className="inline sm:hidden">Seller Hub</span>
            </Link>

            {/* Login / Signup */}
            <Link 
              href={accountUrl}
              className="flex items-center gap-1.5 p-1 text-stone-700 hover:text-stone-950 font-medium text-xs sm:text-sm transition-colors group"
            >
              <User className="w-5 h-5 text-stone-700 group-hover:scale-105 transition-transform" />
              <span className="hidden sm:inline">
                {user ? "Account" : "Login / Signup"}
              </span>
            </Link>

            {/* Wishlist */}
            <Link 
              href="/wishlist"
              aria-label="Wishlist" 
              className="relative p-1 text-stone-700 hover:text-stone-950 transition-colors group"
            >
              <Heart className="w-5 h-5 group-hover:scale-110 transition-transform" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1.5 w-4 h-4 rounded-full bg-[#F6C41E] text-[#1E1B18] text-[9px] font-bold flex items-center justify-center shadow-xs">
                  {wishlist.length}
                </span>
              )}
            </Link>

            {/* Cart / Bag */}
            <Link 
              href="/cart"
              aria-label="Shopping Cart" 
              className="relative p-1 text-stone-700 hover:text-stone-950 transition-colors group"
            >
              <ShoppingBag className="w-5 h-5 group-hover:scale-110 transition-transform" />
              <span className="absolute -top-1 -right-1.5 w-4 h-4 rounded-full bg-[#F6C41E] text-[#1E1B18] text-[9px] font-bold flex items-center justify-center shadow-xs">
                {cartCount}
              </span>
            </Link>

          </div>

        </div>

        {/* Mobile Search Bar Row */}
        <div className="px-4 pb-3 lg:hidden">
          <form onSubmit={handleSearch} className="relative w-full flex items-center">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for handmade gifts, decor, crafts..."
              className="w-full bg-stone-50 border border-stone-200 text-xs text-stone-800 placeholder:text-stone-400 rounded-full pl-4 pr-12 py-2 focus:outline-none focus:bg-white focus:border-[#F6C41E] transition-all"
            />
            <button 
              type="submit" 
              aria-label="Search" 
              className="absolute right-1 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-[#F6C41E] text-[#1E1B18] flex items-center justify-center cursor-pointer shadow-xs"
            >
              <Search className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      </div>

      {/* 3. Desktop Subnavigation Bar Row */}
      <div className="hidden lg:block bg-white border-b border-stone-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-6 py-2">
          
          {/* Left: "☰ All Categories ▾" Yellow Button */}
          <div className="relative">
            <button
              onClick={() => setCategoriesDropdownOpen((prev) => !prev)}
              onMouseEnter={() => setCategoriesDropdownOpen(true)}
              className="flex items-center gap-2 bg-[#F6C41E] hover:bg-[#E5B215] text-[#1E1B18] text-xs font-bold py-2 px-4 rounded-full transition-all cursor-pointer shadow-xs active:scale-95"
            >
              <Menu className="w-4 h-4" />
              <span>All Categories</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${categoriesDropdownOpen ? "rotate-180" : ""}`} />
            </button>

            {/* Dropdown Menu */}
            {categoriesDropdownOpen && (
              <div
                onMouseLeave={() => setCategoriesDropdownOpen(false)}
                className="absolute left-0 top-full mt-1.5 w-60 bg-white rounded-2xl shadow-xl border border-stone-100 py-2 z-50 animate-in fade-in zoom-in-95 duration-150"
              >
                {ALL_CATEGORIES_MENU.map((item, idx) => (
                  <Link
                    key={idx}
                    href={item.href}
                    onClick={() => setCategoriesDropdownOpen(false)}
                    className="flex items-center gap-3 px-4 py-2 text-xs font-medium text-stone-700 hover:text-stone-950 hover:bg-[#FEF9E7] transition-colors"
                  >
                    <span>{item.name}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Navigation Items (Home, Handmade Decor, Wall Art, Home & Living, Gifts, Festive, Custom, New Arrivals) */}
          <nav className="flex items-center gap-6 xl:gap-8 flex-1 justify-center">
            {HEADER_NAV_ITEMS.map((item) => {
              const isActive = item.isExact ? pathname === item.href : pathname.startsWith(item.href);

              return (
                <div key={item.id} className="relative group py-1.5">
                  <Link
                    href={item.href}
                    className={`relative text-xs sm:text-[13px] font-semibold transition-colors flex items-center gap-1 ${
                      isActive 
                        ? "text-stone-950 font-bold" 
                        : "text-stone-700 hover:text-stone-950"
                    }`}
                  >
                    <span>{item.name}</span>
                    {item.badge && (
                      <span className="text-[9px] uppercase font-bold px-1.5 py-0.2 rounded-full bg-amber-100 text-amber-800 border border-amber-300">
                        {item.badge}
                      </span>
                    )}
                  </Link>

                  {/* Active Indicator Underline */}
                  {isActive && (
                    <span className="absolute bottom-0 inset-x-0 h-0.5 bg-[#F6C41E] rounded-full" />
                  )}

                  {/* Sublinks Dropdown if any */}
                  {item.sublinks && (
                    <div className="absolute left-0 top-full hidden group-hover:block w-56 bg-white rounded-xl shadow-lg border border-stone-100 py-2 z-50">
                      {item.sublinks.map((sub, i) => (
                        <Link
                          key={i}
                          href={sub.href}
                          className="block px-4 py-1.5 text-xs text-stone-600 hover:text-stone-950 hover:bg-[#FEF9E7]"
                        >
                          {sub.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Free Shipping Highlight Tag */}
          <div className="hidden xl:flex items-center gap-1.5 text-xs text-stone-500 font-medium shrink-0">
            <Sparkles className="w-3.5 h-3.5 text-[#F6C41E]" />
            <span>Handcrafted in India</span>
          </div>

        </div>
      </div>

      {/* 4. Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div 
            className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity"
            onClick={() => setMobileMenuOpen(false)}
          />

          <div className="fixed inset-y-0 left-0 w-4/5 max-w-sm bg-white shadow-2xl flex flex-col z-50 animate-in slide-in-from-left duration-200">
            {/* Drawer Header */}
            <div className="p-4 border-b border-stone-100 flex items-center justify-between bg-[#FEF9E7]">
              <RainbowLogo size="compact" />
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="w-8 h-8 rounded-full bg-white text-stone-700 flex items-center justify-center shadow-xs"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Navigation Links */}
            <div className="flex-1 overflow-y-auto p-4 space-y-1">
              <div className="text-[10px] font-bold uppercase tracking-wider text-stone-400 mb-2 px-2">
                Explore Categories
              </div>

              {HEADER_NAV_ITEMS.map((item) => (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between px-3 py-2.5 rounded-xl text-stone-800 hover:bg-[#FEF9E7] text-sm font-semibold transition-colors"
                >
                  <span>{item.name}</span>
                  {item.badge && (
                    <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-amber-100 text-amber-800">
                      {item.badge}
                    </span>
                  )}
                </Link>
              ))}

              <div className="border-t border-stone-100 my-3" />

              <div className="text-[10px] font-bold uppercase tracking-wider text-stone-400 mb-2 px-2">
                All Collections
              </div>

              {ALL_CATEGORIES_MENU.map((item, idx) => (
                <Link
                  key={idx}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-stone-600 hover:text-stone-950 hover:bg-stone-50 text-xs font-medium"
                >
                  <span>{item.name}</span>
                </Link>
              ))}
            </div>

            {/* Drawer Footer */}
            <div className="p-4 border-t border-stone-100 bg-stone-50 text-xs text-stone-600 space-y-2">
              <Link
                href={accountUrl}
                onClick={() => setMobileMenuOpen(false)}
                className="block w-full py-2.5 bg-[#F6C41E] text-stone-900 font-bold text-center rounded-xl shadow-xs"
              >
                {user ? "View Account" : "Login / Sign Up"}
              </Link>

              <Link
                href="/seller/login"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-1.5 w-full py-2.5 bg-white border border-amber-300 text-amber-950 font-bold text-center rounded-xl shadow-2xs"
              >
                <Store className="w-4 h-4 text-amber-700" />
                <span>Become a Seller / Seller Hub</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
