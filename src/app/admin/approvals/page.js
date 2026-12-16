"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { 
  CheckCircle2, 
  XCircle, 
  Clock, 
  Sparkles, 
  Search, 
  Percent, 
  TrendingUp, 
  ShieldCheck, 
  AlertCircle,
  Eye,
  Store,
  Layers,
  ArrowRight,
  RefreshCw,
  ExternalLink
} from "lucide-react";
import { 
  getPendingApprovalProducts, 
  approveVendorProduct, 
  rejectVendorProduct, 
  calculateMarketplacePrice 
} from "@/lib/multiVendor";

export default function AdminApprovalsPage() {
  const [pendingProducts, setPendingProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [actionLoading, setActionLoading] = useState(null);
  const [notification, setNotification] = useState(null);

  // Per-item editable state: commission percentages & custom prices
  const [approvalSettings, setApprovalSettings] = useState({});
  // Rejection modal state
  const [rejectModalItem, setRejectModalItem] = useState(null);
  const [rejectionReason, setRejectionReason] = useState("");

  const loadData = async () => {
    setLoading(true);
    try {
      const items = await getPendingApprovalProducts();
      setPendingProducts(items);

      // Initialize default settings per product
      const initial = {};
      items.forEach(item => {
        const defaultRate = item.adminCommissionPercent || 15;
        const calc = calculateMarketplacePrice(item.vendorPrice || item.price || 500, defaultRate);
        initial[item.id] = {
          commissionPercent: defaultRate,
          sellingPrice: calc.sellingPrice
        };
      });
      setApprovalSettings(initial);
    } catch (err) {
      console.error("Failed to load pending products:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleCommissionChange = (productId, newRate, vendorPrice) => {
    const rate = Math.max(0, Math.min(100, Number(newRate) || 0));
    const calc = calculateMarketplacePrice(vendorPrice, rate);
    setApprovalSettings(prev => ({
      ...prev,
      [productId]: {
        commissionPercent: rate,
        sellingPrice: calc.sellingPrice
      }
    }));
  };

  const handleCustomSellingPriceChange = (productId, newPrice, vendorPrice) => {
    const price = Number(newPrice) || 0;
    const vPrice = Number(vendorPrice) || 0;
    const impliedRate = vPrice > 0 ? Math.round(((price - vPrice) / vPrice) * 100) : 0;
    setApprovalSettings(prev => ({
      ...prev,
      [productId]: {
        commissionPercent: Math.max(0, impliedRate),
        sellingPrice: price
      }
    }));
  };

  const handleApprove = async (product) => {
    setActionLoading(product.id);
    const settings = approvalSettings[product.id] || { commissionPercent: 15, sellingPrice: null };

    try {
      await approveVendorProduct(product.id, settings.commissionPercent, settings.sellingPrice);
      setNotification({
        type: "success",
        message: `Approved "${product.name}" with ${settings.commissionPercent}% platform commission! The product is now listed live on Rainbow.`
      });
      // Remove from pending list
      setPendingProducts(prev => prev.filter(p => p.id !== product.id));
    } catch (err) {
      console.error("Approval error:", err);
      setNotification({
        type: "error",
        message: `Failed to approve product: ${err?.message || err}`
      });
    } finally {
      setActionLoading(null);
    }
  };

  const handleRejectConfirm = async () => {
    if (!rejectModalItem) return;
    setActionLoading(rejectModalItem.id);

    try {
      await rejectVendorProduct(rejectModalItem.id, rejectionReason || "Does not meet artisan craft standards");
      setNotification({
        type: "info",
        message: `Product "${rejectModalItem.name}" rejected and returned to vendor with feedback.`
      });
      setPendingProducts(prev => prev.filter(p => p.id !== rejectModalItem.id));
      setRejectModalItem(null);
      setRejectionReason("");
    } catch (err) {
      console.error("Rejection error:", err);
      setNotification({
        type: "error",
        message: `Failed to reject product: ${err?.message || err}`
      });
    } finally {
      setActionLoading(null);
    }
  };

  const filteredProducts = pendingProducts.filter(p => {
    const q = searchQuery.toLowerCase();
    return (
      p.name?.toLowerCase().includes(q) ||
      p.vendorName?.toLowerCase().includes(q) ||
      p.categoryName?.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-16">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-700 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200">
              Flipkart-Style Marketplace Engine
            </span>
          </div>
          <h1 className="text-2xl font-serif font-bold text-stone-900 mt-1">
            Vendor Product Approval & Commission Hub
          </h1>
          <p className="text-xs text-stone-500 mt-0.5">
            Review incoming vendor products, set Rainbow&apos;s commission percentage, and publish live to storefront.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={loadData}
            disabled={loading}
            className="flex items-center gap-2 px-3 py-2 rounded-xl border border-stone-200 bg-white hover:bg-stone-50 text-stone-700 text-xs font-semibold shadow-sm transition"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
            <span>Refresh Queue</span>
          </button>

          <Link
            href="/admin/vendors"
            className="flex items-center gap-1.5 px-4 py-2 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-xs font-bold shadow-sm transition"
          >
            <Store className="w-3.5 h-3.5" />
            <span>Manage All Vendors</span>
          </Link>
        </div>
      </div>

      {/* Notification Banner */}
      {notification && (
        <div className={`p-4 rounded-xl text-xs font-medium flex items-center justify-between border ${
          notification.type === "success" 
            ? "bg-emerald-50 border-emerald-200 text-emerald-900"
            : notification.type === "info"
            ? "bg-stone-100 border-stone-300 text-stone-800"
            : "bg-rose-50 border-rose-200 text-rose-800"
        }`}>
          <span>{notification.message}</span>
          <button
            onClick={() => setNotification(null)}
            className="text-stone-400 hover:text-stone-700 font-bold ml-4"
          >
            ×
          </button>
        </div>
      )}

      {/* Summary KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl border border-stone-200/80 p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-stone-500">
              Pending Approvals
            </span>
            <span className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold text-xs">
              {pendingProducts.length}
            </span>
          </div>
          <div className="text-2xl font-bold text-stone-900 mt-2">
            {pendingProducts.length} <span className="text-xs font-normal text-stone-500">products awaiting review</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-amber-600 mt-2 font-medium">
            <Clock className="w-3.5 h-3.5" />
            <span>Vendors awaiting listing notification</span>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-stone-200/80 p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-stone-500">
              Default Commission
            </span>
            <span className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold text-xs">
              %
            </span>
          </div>
          <div className="text-2xl font-bold text-stone-900 mt-2">
            15% <span className="text-xs font-normal text-stone-500">standard craft platform fee</span>
          </div>
          <div className="text-xs text-stone-500 mt-2">
            Admin can customize per product or per vendor
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-stone-200/80 p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-stone-500">
              Multi-Vendor Attribution
            </span>
            <span className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-xs">
              <Store className="w-4 h-4" />
            </span>
          </div>
          <div className="text-2xl font-bold text-stone-900 mt-2">
            Flipkart Mode <span className="text-xs font-normal text-stone-500">Active</span>
          </div>
          <div className="text-xs text-stone-500 mt-2">
            Storefront shows &quot;Sold by: [Artisan Store]&quot;
          </div>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-white rounded-2xl border border-stone-200/80 p-4 shadow-sm flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div className="relative w-full sm:w-96">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
          <input
            type="text"
            placeholder="Search pending product, artisan, or category..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-xs rounded-xl border border-stone-200 text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-400 bg-stone-50/50"
          />
        </div>

        <div className="text-xs text-stone-500 font-medium">
          Showing <strong>{filteredProducts.length}</strong> of {pendingProducts.length} pending items
        </div>
      </div>

      {/* Products Pending Queue */}
      {loading ? (
        <div className="bg-white rounded-2xl border border-stone-200 p-12 text-center space-y-3">
          <div className="w-8 h-8 border-2 border-amber-500 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-xs text-stone-500">Loading vendor approval submissions...</p>
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="bg-white rounded-2xl border border-stone-200 p-12 text-center space-y-3">
          <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-stone-900">Queue is Clear!</h3>
          <p className="text-xs text-stone-500 max-w-md mx-auto">
            All submitted vendor products have been approved or reviewed. New vendor listings will appear here automatically.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {filteredProducts.map((product) => {
            const currentSetting = approvalSettings[product.id] || {
              commissionPercent: product.adminCommissionPercent || 15,
              sellingPrice: product.suggestedPrice || 0
            };
            const vendorPrice = Number(product.vendorPrice || product.price || 500);
            const commAmt = Math.round((vendorPrice * currentSetting.commissionPercent) / 100);
            const finalSellingPrice = currentSetting.sellingPrice || (vendorPrice + commAmt);

            return (
              <div 
                key={product.id}
                className="bg-white rounded-2xl border border-stone-200/90 shadow-sm overflow-hidden hover:border-amber-300 transition"
              >
                <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
                  {/* Left: Product Media & Information (5 cols) */}
                  <div className="lg:col-span-5 flex gap-4">
                    <div className="w-28 h-28 rounded-xl overflow-hidden border border-stone-200 shrink-0 bg-stone-100">
                      <img
                        src={product.images?.[0] || "https://ik.imagekit.io/rainbowartz/Rainbow/Golden%20Hands,%20Painted%20Pot.webp"}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="space-y-1.5 flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200">
                          {product.categoryName || "Artisan Craft"}
                        </span>
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-amber-100/60 text-amber-800">
                          Awaiting Commission
                        </span>
                      </div>

                      <h3 className="text-base font-serif font-bold text-stone-900 line-clamp-1">
                        {product.name}
                      </h3>

                      <p className="text-xs text-stone-500 line-clamp-2">
                        {product.tagline || product.description || "Handcrafted artisan product submitted for live marketplace listing."}
                      </p>

                      {/* Vendor Attribution Badge */}
                      <div className="pt-1 flex items-center gap-2 text-xs">
                        <div className="flex items-center gap-1 font-semibold text-stone-800">
                          <Store className="w-3.5 h-3.5 text-amber-600" />
                          <span>{product.vendorName || "Artisan Seller"}</span>
                        </div>
                        <span className="text-stone-300">•</span>
                        <span className="text-stone-500 text-[11px]">Stock: {product.stock || 10}</span>
                      </div>
                    </div>
                  </div>

                  {/* Middle: Live Commission & Price Setting (4 cols) */}
                  <div className="lg:col-span-4 bg-stone-50/80 rounded-xl p-4 border border-stone-200 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-stone-600">
                        Admin Commission Engine
                      </span>
                      <span className="text-[11px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                        Flipkart Model
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <div>
                        <span className="text-stone-500 block text-[11px]">Vendor Payout</span>
                        <span className="text-sm font-bold text-stone-900 block">
                          ₹{vendorPrice.toLocaleString()}
                        </span>
                        <span className="text-[10px] text-stone-400">Vendor bank credit</span>
                      </div>

                      <div>
                        <label className="text-stone-700 font-bold block text-[11px]">
                          Admin Commission %
                        </label>
                        <div className="flex items-center gap-1 mt-0.5">
                          <input
                            type="number"
                            min="0"
                            max="80"
                            value={currentSetting.commissionPercent}
                            onChange={(e) => handleCommissionChange(product.id, e.target.value, vendorPrice)}
                            className="w-16 px-2 py-1 text-xs font-bold text-stone-900 bg-white border border-stone-300 rounded-lg text-center focus:outline-none focus:ring-2 focus:ring-amber-400"
                          />
                          <span className="text-xs font-bold text-stone-500">%</span>
                        </div>
                      </div>
                    </div>

                    <div className="border-t border-stone-200/80 pt-2 flex items-center justify-between text-xs">
                      <div>
                        <span className="text-[11px] text-stone-500 block">Rainbow Fee (+₹{commAmt})</span>
                        <span className="text-sm font-bold text-amber-700">₹{commAmt}</span>
                      </div>

                      <div className="text-right">
                        <span className="text-[11px] text-stone-500 block">Final Customer Price</span>
                        <div className="flex items-center gap-1 justify-end">
                          <span className="text-xs font-bold text-stone-600">₹</span>
                          <input
                            type="number"
                            value={finalSellingPrice}
                            onChange={(e) => handleCustomSellingPriceChange(product.id, e.target.value, vendorPrice)}
                            className="w-20 px-2 py-1 text-xs font-extrabold text-stone-950 bg-amber-100/50 border border-amber-300 rounded-lg text-right focus:outline-none focus:ring-2 focus:ring-amber-400"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right: Actions (3 cols) */}
                  <div className="lg:col-span-3 flex flex-col justify-between gap-3">
                    <div className="text-right">
                      <span className="text-[11px] text-stone-500 block">Submitted At</span>
                      <span className="text-xs font-medium text-stone-700">
                        {product.submittedAt ? new Date(product.submittedAt?.seconds ? product.submittedAt.seconds * 1000 : product.submittedAt).toLocaleDateString() : "Today"}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <button
                        onClick={() => handleApprove(product)}
                        disabled={actionLoading === product.id}
                        className="w-full py-2.5 px-4 bg-emerald-600 hover:bg-emerald-700 disabled:bg-stone-300 text-white font-bold rounded-xl text-xs shadow-sm transition flex items-center justify-center gap-2"
                      >
                        {actionLoading === product.id ? (
                          <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        ) : (
                          <CheckCircle2 className="w-4 h-4" />
                        )}
                        <span>Approve & List Live (₹{finalSellingPrice})</span>
                      </button>

                      <button
                        onClick={() => {
                          setRejectModalItem(product);
                          setRejectionReason("");
                        }}
                        disabled={actionLoading === product.id}
                        className="w-full py-2 px-4 bg-white hover:bg-rose-50 text-rose-700 border border-rose-200 font-semibold rounded-xl text-xs transition flex items-center justify-center gap-1.5"
                      >
                        <XCircle className="w-3.5 h-3.5" />
                        <span>Reject Product</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Reject Modal */}
      {rejectModalItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/40 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl space-y-4 animate-scale-up">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
                <XCircle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-stone-900">Reject Vendor Product</h3>
                <p className="text-xs text-stone-500">Provide clear feedback to {rejectModalItem.vendorName}</p>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-stone-700 block">
                Rejection Reason / Guidance *
              </label>
              <textarea
                rows="3"
                value={rejectionReason}
                onChange={(e) => setRejectionReason(e.target.value)}
                placeholder="e.g. Please upload higher resolution photos without watermarks and specify dimensions."
                className="w-full p-3 text-xs rounded-xl border border-stone-300 text-stone-900 focus:outline-none focus:ring-2 focus:ring-rose-400"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setRejectModalItem(null)}
                className="px-4 py-2 text-xs font-semibold text-stone-600 hover:bg-stone-100 rounded-lg"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleRejectConfirm}
                disabled={actionLoading === rejectModalItem.id}
                className="px-4 py-2 text-xs font-bold text-white bg-rose-600 hover:bg-rose-700 rounded-lg shadow-sm"
              >
                Confirm Rejection
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
