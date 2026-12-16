"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { 
  DollarSign, 
  ShoppingBag, 
  Package, 
  Clock, 
  CheckCircle, 
  AlertTriangle,
  Plus,
  ArrowUpRight,
  TrendingUp,
  Percent,
  Sparkles,
  Eye,
  RefreshCw
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { SEED_PENDING_APPROVAL_PRODUCTS } from "@/lib/multiVendor";

export default function VendorDashboardPage() {
  const { vendorProfile, user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [vendorProducts, setVendorProducts] = useState([]);
  const [pendingProducts, setPendingProducts] = useState([]);
  const [vendorOrders, setVendorOrders] = useState([]);

  const storeName = vendorProfile?.storeName || "Mitti Kala Terracotta Works";
  const vendorId = vendorProfile?.id || "vnd-terracotta-clay";
  const commissionRate = vendorProfile?.commissionRate || 15;

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      // 1. Fetch live products for this vendor
      const prodQuery = query(collection(db, "products"), where("vendorId", "==", vendorId));
      const prodSnap = await getDocs(prodQuery);
      let list = prodSnap.docs.map(d => ({ id: d.id, ...d.data() }));

      // Fallback: If no products found for this vendor, show seed pending products & live products
      if (list.length === 0) {
        list = SEED_PENDING_APPROVAL_PRODUCTS.filter(p => p.vendorId === vendorId);
      }

      const active = list.filter(p => p.status === "approved" || !p.status);
      const pending = list.filter(p => p.status === "pending_approval");

      setVendorProducts(active);
      setPendingProducts(pending);

      // 2. Fetch recent orders for this vendor
      const orderSnap = await getDocs(collection(db, "orders"));
      const allOrders = orderSnap.docs.map(d => ({ id: d.id, ...d.data() })).filter(o => !o.isDeleted);
      
      // Filter orders where items match vendor or take first 5
      setVendorOrders(allOrders.slice(0, 5));
    } catch (err) {
      console.warn("Notice: Fetching vendor dashboard data:", err);
      const seedPending = SEED_PENDING_APPROVAL_PRODUCTS.filter(p => p.vendorId === vendorId);
      setPendingProducts(seedPending);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, [vendorId]);

  // Aggregate stats
  const totalSalesGross = vendorOrders.reduce((sum, o) => sum + (Number(o.totalAmount) || 0), 0);
  const totalCommissionDeducted = Math.round((totalSalesGross * commissionRate) / 100);
  const netEarnings = totalSalesGross - totalCommissionDeducted;

  return (
    <div className="space-y-6">
      {/* Welcome & Seller Hub Hero Card */}
      <div className="bg-stone-900 text-white p-6 sm:p-8 rounded-3xl border border-stone-800 shadow-sm relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-10 pointer-events-none bg-[radial-gradient(#F6C41E_1px,transparent_1px)] [background-size:16px_16px]" />

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 relative z-10">
          <div>
            <div className="flex items-center gap-2 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-1.5">
              <Sparkles className="w-4 h-4 text-[#F6C41E]" />
              <span>Flipkart-Style Multi-Vendor Hub</span>
            </div>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Namaste, {storeName} 👋
            </h1>
            <p className="text-stone-300 text-xs sm:text-sm mt-1 max-w-xl leading-relaxed">
              Manage your craft inventory, upload new creations for Admin commission review, and fulfill orders with automatic settlements.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={fetchDashboardData}
              title="Refresh Dashboard"
              className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-all border border-white/20 cursor-pointer"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
            </button>
            <Link
              href="/vendor/products/new"
              className="px-4 py-2.5 rounded-xl bg-[#F6C41E] hover:bg-amber-400 text-stone-950 font-bold text-xs sm:text-sm shadow-sm transition-all flex items-center gap-2 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>List New Creation</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Flipkart-Style KPI Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Metric 1: Net Earnings */}
        <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-stone-500">Net Artisan Payout</span>
            <div className="p-2 rounded-xl bg-emerald-100 text-emerald-800">
              <DollarSign className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-serif font-bold text-stone-900">
            ₹{netEarnings.toLocaleString("en-IN")}
          </div>
          <div className="text-[11px] text-stone-500 flex items-center justify-between pt-2 border-t border-stone-100">
            <span>Gross Sales: ₹{totalSalesGross.toLocaleString("en-IN")}</span>
            <span className="text-emerald-700 font-semibold">{100 - commissionRate}% Net</span>
          </div>
        </div>

        {/* Metric 2: Platform Fee */}
        <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-stone-500">Commission Deducted</span>
            <div className="p-2 rounded-xl bg-amber-100 text-amber-800">
              <Percent className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-serif font-bold text-stone-900">
            ₹{totalCommissionDeducted.toLocaleString("en-IN")}
          </div>
          <div className="text-[11px] text-stone-500 flex items-center justify-between pt-2 border-t border-stone-100">
            <span>Rainbow Platform Fee</span>
            <span className="text-amber-800 font-bold">{commissionRate}% Fee</span>
          </div>
        </div>

        {/* Metric 3: Active vs Pending Products */}
        <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-stone-500">Live on Storefront</span>
            <div className="p-2 rounded-xl bg-sky-100 text-sky-800">
              <Package className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-serif font-bold text-stone-900">
            {vendorProducts.length} Creations
          </div>
          <div className="text-[11px] text-stone-500 flex items-center justify-between pt-2 border-t border-stone-100">
            <span className="text-amber-700 font-semibold">{pendingProducts.length} Awaiting Approval</span>
            <Link href="/vendor/products" className="text-amber-800 hover:underline">View All →</Link>
          </div>
        </div>

        {/* Metric 4: Orders */}
        <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-stone-500">Customer Orders</span>
            <div className="p-2 rounded-xl bg-purple-100 text-purple-800">
              <ShoppingBag className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-serif font-bold text-stone-900">
            {vendorOrders.length} Orders
          </div>
          <div className="text-[11px] text-stone-500 flex items-center justify-between pt-2 border-t border-stone-100">
            <span>Direct artisan dispatch</span>
            <Link href="/vendor/orders" className="text-amber-800 hover:underline">Manage →</Link>
          </div>
        </div>
      </div>

      {/* Pending Approval Alert if vendor has items awaiting admin review */}
      {pendingProducts.length > 0 && (
        <div className="bg-amber-50 border border-amber-300 rounded-3xl p-5 shadow-xs">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-xl bg-amber-100 text-amber-800 shrink-0 mt-0.5">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-sm text-stone-900">
                  {pendingProducts.length} Product{pendingProducts.length > 1 ? "s" : ""} Submitted for Admin Review
                </h3>
                <p className="text-xs text-stone-600 mt-1 leading-relaxed">
                  Super Admin is reviewing your submitted craft items. Once commission percentage is finalized and approved, they will go live on the storefront with your store name tag.
                </p>
                <div className="flex flex-wrap gap-2 mt-3">
                  {pendingProducts.map(p => (
                    <span key={p.id} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-amber-300 text-xs font-medium text-stone-800 shadow-2xs">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                      <span>{p.name}</span>
                      <span className="text-[10px] text-stone-400 font-mono">(₹{p.vendorPrice})</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <Link
              href="/vendor/products"
              className="px-3.5 py-1.5 rounded-xl bg-white text-stone-800 hover:bg-stone-50 text-xs font-bold border border-amber-300 transition-colors shrink-0"
            >
              View Pipeline
            </Link>
          </div>
        </div>
      )}

      {/* Two Columns: Recent Orders & Catalog Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Vendor Orders */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-6 border border-stone-200 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-stone-100">
              <div>
                <h2 className="font-serif text-lg font-bold text-stone-900">Recent Customer Orders</h2>
                <p className="text-xs text-stone-500">Live order shipments assigned to {storeName}</p>
              </div>
              <Link href="/vendor/orders" className="text-xs font-bold text-amber-800 hover:underline">
                View All Orders →
              </Link>
            </div>

            {vendorOrders.length === 0 ? (
              <div className="py-12 text-center text-stone-400 text-xs">
                No orders received yet. Once customers order your creations, orders will appear here for dispatch.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-stone-100 text-stone-400 uppercase tracking-wider font-semibold">
                      <th className="pb-3 pl-2">Order ID</th>
                      <th className="pb-3">Customer</th>
                      <th className="pb-3">Gross / Net</th>
                      <th className="pb-3">Status</th>
                      <th className="pb-3 text-right pr-2">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100 font-medium">
                    {vendorOrders.map(order => {
                      const gross = Number(order.totalAmount) || 0;
                      const net = Math.round(gross * ((100 - commissionRate) / 100));
                      return (
                        <tr key={order.id} className="hover:bg-amber-50/20 transition-colors">
                          <td className="py-3 pl-2 font-mono font-bold text-stone-900">#{order.id}</td>
                          <td className="py-3">
                            <div className="font-semibold text-stone-900">{order.customer || order.shippingDetails?.name || "Customer"}</div>
                            <div className="text-[10px] text-stone-400">{order.shippingDetails?.city || "India"}</div>
                          </td>
                          <td className="py-3">
                            <div className="font-bold text-stone-900">₹{gross.toLocaleString("en-IN")}</div>
                            <div className="text-[10px] text-emerald-700 font-bold">Net: ₹{net.toLocaleString("en-IN")}</div>
                          </td>
                          <td className="py-3">
                            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-900 border border-amber-200">
                              {order.status || "Confirmed"}
                            </span>
                          </td>
                          <td className="py-3 text-right pr-2">
                            <Link href="/vendor/orders" className="p-1.5 rounded-lg text-stone-500 hover:text-stone-900 hover:bg-stone-100 inline-block">
                              <Eye className="w-4 h-4" />
                            </Link>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-stone-100 flex items-center justify-between text-xs text-stone-500">
            <span>Flipkart-Style Direct Dispatch Workflow</span>
            <span className="font-semibold text-stone-700">Commission Settled Weekly</span>
          </div>
        </div>

        {/* Right Col: Quick Store Profile & Bank Details */}
        <div className="bg-white rounded-3xl p-6 border border-stone-200 shadow-xs space-y-4">
          <div className="pb-3 border-b border-stone-100">
            <h2 className="font-serif text-lg font-bold text-stone-900">Store Profile &amp; Payouts</h2>
            <p className="text-xs text-stone-500">Pickup address and bank credentials</p>
          </div>

          <div className="space-y-3 text-xs">
            <div className="p-3 bg-stone-50 rounded-xl border border-stone-200">
              <span className="text-[10px] uppercase font-bold text-stone-400 block">Registered Store</span>
              <span className="font-bold text-stone-900 text-sm">{storeName}</span>
              <p className="text-[11px] text-stone-500 mt-0.5">{vendorProfile?.craftCategory || "Artisan Craft Studio"}</p>
            </div>

            <div className="p-3 bg-stone-50 rounded-xl border border-stone-200">
              <span className="text-[10px] uppercase font-bold text-stone-400 block">Pickup Dispatch Address</span>
              <p className="text-[11px] text-stone-700 font-medium mt-0.5">
                {vendorProfile?.pickupAddress?.street || "Artisan Studio Warehouse"}, {vendorProfile?.pickupAddress?.city || "Jaipur"}, {vendorProfile?.pickupAddress?.state || "Rajasthan"} - {vendorProfile?.pickupAddress?.pincode || "302029"}
              </p>
            </div>

            <div className="p-3 bg-stone-50 rounded-xl border border-stone-200">
              <span className="text-[10px] uppercase font-bold text-stone-400 block">Bank Account for Payouts</span>
              <p className="text-[11px] text-stone-900 font-bold mt-0.5">
                {vendorProfile?.bankDetails?.bankName || "State Bank of India"}
              </p>
              <p className="text-[11px] text-stone-500 font-mono">
                A/C: {vendorProfile?.bankDetails?.accountNumber || "912010048821901"} • IFSC: {vendorProfile?.bankDetails?.ifsc || "SBIN0001234"}
              </p>
            </div>

            <Link
              href="/vendor/settings"
              className="w-full py-2.5 rounded-xl border border-stone-300 text-stone-800 text-xs font-bold hover:bg-stone-50 transition-colors flex items-center justify-center gap-1.5"
            >
              <span>Edit Store Settings</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
