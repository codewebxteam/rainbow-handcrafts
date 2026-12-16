"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { 
  Plus, 
  Search, 
  Package, 
  Clock, 
  CheckCircle, 
  XCircle, 
  Eye, 
  Edit3, 
  Trash2,
  Sparkles,
  Percent,
  Minus
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { collection, getDocs, query, where, doc, deleteDoc, updateDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { SEED_PENDING_APPROVAL_PRODUCTS } from "@/lib/multiVendor";

export default function VendorProductsPage() {
  const { vendorProfile } = useAuth();
  const [productsList, setProductsList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("all"); // 'all' | 'approved' | 'pending' | 'rejected'

  const vendorId = vendorProfile?.id || "vnd-terracotta-clay";
  const storeName = vendorProfile?.storeName || "Mitti Kala Terracotta Works";

  const fetchVendorProducts = async () => {
    setLoading(true);
    try {
      const q = query(collection(db, "products"), where("vendorId", "==", vendorId));
      const snap = await getDocs(q);
      let list = snap.docs.map(d => ({ id: d.id, ...d.data() }));

      // Fallback: If empty, include seed products for this vendor
      if (list.length === 0) {
        list = SEED_PENDING_APPROVAL_PRODUCTS.filter(p => p.vendorId === vendorId);
      }

      setProductsList(list);
    } catch (err) {
      console.warn("Notice: Fetching vendor products:", err);
      const seedProducts = SEED_PENDING_APPROVAL_PRODUCTS.filter(p => p.vendorId === vendorId);
      setProductsList(seedProducts);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVendorProducts();
  }, [vendorId]);

  const handleDelete = async (id) => {
    if (confirm("Are you sure you want to withdraw this creation?")) {
      try {
        await deleteDoc(doc(db, "products", id));
        setProductsList(prev => prev.filter(p => p.id !== id));
      } catch (err) {
        alert("Failed to delete product: " + err.message);
      }
    }
  };

  const handleStockChange = async (id, currentStock, delta) => {
    const newStock = Math.max(0, (currentStock || 0) + delta);
    try {
      await updateDoc(doc(db, "products", id), { stock: newStock });
      setProductsList(prev => prev.map(p => p.id === id ? { ...p, stock: newStock } : p));
    } catch (err) {
      alert("Failed to update stock: " + err.message);
    }
  };

  const filteredProducts = productsList.filter(p => {
    const status = p.status || "approved";
    if (activeTab === "approved" && status !== "approved") return false;
    if (activeTab === "pending" && status !== "pending_approval") return false;
    if (activeTab === "rejected" && status !== "rejected") return false;

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return p.name?.toLowerCase().includes(q) || p.categoryName?.toLowerCase().includes(q) || p.id?.toLowerCase().includes(q);
    }
    return true;
  });

  const approvedCount = productsList.filter(p => (p.status || "approved") === "approved").length;
  const pendingCount = productsList.filter(p => p.status === "pending_approval").length;
  const rejectedCount = productsList.filter(p => p.status === "rejected").length;

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-stone-200 shadow-xs">
        <div>
          <h1 className="font-serif text-2xl font-bold text-stone-900">
            My Craft Catalog &amp; Submissions
          </h1>
          <p className="text-xs text-stone-500 mt-1">
            Creations listed by {storeName}. Submitted products are reviewed by Admin for commission approval.
          </p>
        </div>

        <Link
          href="/vendor/products/new"
          className="px-4 py-2.5 rounded-xl bg-stone-900 hover:bg-black text-[#F6C41E] font-bold text-xs sm:text-sm shadow-xs transition-all flex items-center gap-2 self-start sm:self-auto cursor-pointer border border-stone-800"
        >
          <Plus className="w-4 h-4" />
          <span>Upload New Creation</span>
        </Link>
      </div>

      {/* Tabs & Search Filter */}
      <div className="bg-white p-4 rounded-2xl border border-stone-200 shadow-xs flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Status Filter Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0">
          <button
            onClick={() => setActiveTab("all")}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
              activeTab === "all" ? "bg-stone-900 text-amber-300 font-bold shadow-xs" : "bg-stone-100 text-stone-600 hover:bg-stone-200"
            }`}
          >
            All Creations ({productsList.length})
          </button>

          <button
            onClick={() => setActiveTab("approved")}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === "approved" ? "bg-emerald-800 text-white font-bold shadow-xs" : "bg-stone-100 text-stone-600 hover:bg-stone-200"
            }`}
          >
            <CheckCircle className="w-3.5 h-3.5" />
            <span>Live on Storefront ({approvedCount})</span>
          </button>

          <button
            onClick={() => setActiveTab("pending")}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === "pending" ? "bg-amber-500 text-stone-950 font-bold shadow-xs" : "bg-stone-100 text-stone-600 hover:bg-stone-200"
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>Pending Admin Review ({pendingCount})</span>
          </button>

          {rejectedCount > 0 && (
            <button
              onClick={() => setActiveTab("rejected")}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 ${
                activeTab === "rejected" ? "bg-rose-700 text-white font-bold shadow-xs" : "bg-stone-100 text-stone-600 hover:bg-stone-200"
              }`}
            >
              <XCircle className="w-3.5 h-3.5" />
              <span>Rejected ({rejectedCount})</span>
            </button>
          )}
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name or category..."
            className="w-full bg-stone-50 border border-stone-200 rounded-xl pl-10 pr-3.5 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500/40"
          />
        </div>
      </div>

      {/* Catalog Table */}
      <div className="bg-white rounded-3xl border border-stone-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-stone-50 border-b border-stone-200 text-stone-500 font-semibold uppercase tracking-wider">
                <th className="py-3.5 px-4">Craft Creation</th>
                <th className="py-3.5 px-4">Category</th>
                <th className="py-3.5 px-4">Vendor Payout</th>
                <th className="py-3.5 px-4">Platform Fee &amp; Final Price</th>
                <th className="py-3.5 px-4">Stock</th>
                <th className="py-3.5 px-4">Approval Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 font-medium">
              {filteredProducts.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-16 text-stone-400">
                    <Package className="w-10 h-10 mx-auto text-stone-300 mb-2 stroke-1" />
                    <p className="font-semibold text-stone-700">No creations found in this view</p>
                    <p className="text-[11px] mt-1">Upload your handcrafted creation to start selling on Rainbow Art &amp; Craft.</p>
                  </td>
                </tr>
              ) : (
                filteredProducts.map(product => {
                  const status = product.status || "approved";
                  const vPrice = product.vendorPrice || product.price || 0;
                  const finalPrice = product.price || vPrice;
                  const comm = product.adminCommissionPercent || 15;

                  return (
                    <tr key={product.id} className="hover:bg-amber-50/20 transition-colors">
                      {/* Image & Title */}
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-14 rounded-xl overflow-hidden bg-stone-100 relative shrink-0 border border-stone-200">
                            <img
                              src={product.images?.[0] || "/placeholder.jpg"}
                              alt={product.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div>
                            <div className="font-serif font-bold text-sm text-stone-900">
                              {product.name}
                            </div>
                            <div className="text-[10px] text-stone-400 font-mono">
                              SKU: {product.id?.toUpperCase()}
                            </div>
                          </div>
                        </div>
                      </td>

                      {/* Category */}
                      <td className="py-3.5 px-4 text-stone-700">
                        <div className="font-semibold">{product.categoryName || product.category || "General"}</div>
                        <div className="text-[10px] text-stone-400">{product.subcategoryName || ""}</div>
                      </td>

                      {/* Vendor Price */}
                      <td className="py-3.5 px-4">
                        <div className="font-bold text-emerald-800 text-sm">
                          ₹{vPrice.toLocaleString("en-IN")}
                        </div>
                        <span className="text-[10px] text-stone-400">Your Net Earnings</span>
                      </td>

                      {/* Commission & Final Price */}
                      <td className="py-3.5 px-4">
                        <div className="font-bold text-stone-900">
                          ₹{finalPrice.toLocaleString("en-IN")}
                        </div>
                        <div className="text-[10px] text-amber-800 font-semibold flex items-center gap-1">
                          <Percent className="w-3 h-3 text-amber-600" />
                          <span>Admin Fee: {comm}%</span>
                        </div>
                      </td>

                      {/* Stock */}
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-2">
                          <span className={`px-2 py-0.5 rounded-lg text-[10px] font-bold ${
                            (product.stock || 0) <= 3
                              ? "bg-rose-100 text-rose-700 border border-rose-200"
                              : "bg-emerald-100 text-emerald-700 border border-emerald-200"
                          }`}>
                            {product.stock ?? 0} pcs
                          </span>

                          <div className="flex items-center bg-stone-100 rounded-lg overflow-hidden border border-stone-200">
                            <button
                              onClick={() => handleStockChange(product.id, product.stock, -1)}
                              className="p-1 hover:bg-stone-200 text-stone-600 cursor-pointer"
                              title="Decrease"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <button
                              onClick={() => handleStockChange(product.id, product.stock, 1)}
                              className="p-1 hover:bg-stone-200 text-stone-600 border-l border-stone-200 cursor-pointer"
                              title="Increase"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      </td>

                      {/* Status */}
                      <td className="py-3.5 px-4">
                        {status === "approved" ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">
                            <CheckCircle className="w-3 h-3 text-emerald-600" />
                            <span>Live Approved</span>
                          </span>
                        ) : status === "pending_approval" ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold bg-amber-100 text-amber-900 border border-amber-300">
                            <Clock className="w-3 h-3 text-amber-600 animate-spin" />
                            <span>Awaiting Admin Review</span>
                          </span>
                        ) : (
                          <div>
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold bg-rose-100 text-rose-800 border border-rose-300">
                              <XCircle className="w-3 h-3 text-rose-600" />
                              <span>Rejected</span>
                            </span>
                            {product.rejectionReason && (
                              <p className="text-[10px] text-rose-600 mt-0.5">{product.rejectionReason}</p>
                            )}
                          </div>
                        )}
                      </td>

                      {/* Actions */}
                      <td className="py-3.5 px-4 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          {status === "approved" && (
                            <Link
                              href={`/product/${product.slug}`}
                              target="_blank"
                              title="View on Storefront"
                              className="p-1.5 rounded-lg text-stone-500 hover:text-stone-900 hover:bg-stone-100 transition-colors"
                            >
                              <Eye className="w-4 h-4" />
                            </Link>
                          )}
                          <button
                            onClick={() => handleDelete(product.id)}
                            title="Withdraw / Delete"
                            className="p-1.5 rounded-lg text-stone-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
