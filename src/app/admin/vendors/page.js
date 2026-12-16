"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { 
  Store, 
  Search, 
  Star, 
  MapPin, 
  Phone, 
  Mail, 
  ShieldCheck, 
  TrendingUp, 
  ExternalLink,
  Plus,
  Percent,
  CheckCircle2,
  PackageCheck,
  UserCheck
} from "lucide-react";
import { getVendorsList, SEED_VENDORS } from "@/lib/multiVendor";
import { useAuth } from "@/context/AuthContext";

export default function AdminVendorsPage() {
  const router = useRouter();
  const { selectDemoVendor } = useAuth();
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [editingCommissionId, setEditingCommissionId] = useState(null);
  const [commissionDraft, setCommissionDraft] = useState("");

  useEffect(() => {
    async function fetchVendors() {
      setLoading(true);
      try {
        const list = await getVendorsList();
        setVendors(list);
      } catch (err) {
        console.error("Failed to load vendors:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchVendors();
  }, []);

  const handleImpersonate = (vendor) => {
    selectDemoVendor(vendor.id);
    router.push("/vendor");
  };

  const handleSaveCommission = (vendorId) => {
    const rate = Number(commissionDraft);
    if (!isNaN(rate) && rate >= 0 && rate <= 100) {
      setVendors(prev => prev.map(v => v.id === vendorId ? { ...v, commissionRate: rate } : v));
      setEditingCommissionId(null);
    }
  };

  const filtered = vendors.filter(v => {
    const q = searchQuery.toLowerCase();
    return (
      v.storeName?.toLowerCase().includes(q) ||
      v.ownerName?.toLowerCase().includes(q) ||
      v.craftCategory?.toLowerCase().includes(q) ||
      v.pickupAddress?.city?.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-700 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200">
              Flipkart Marketplace Seller Directory
            </span>
          </div>
          <h1 className="text-2xl font-serif font-bold text-stone-900 mt-1">
            Artisan Vendors & Stores
          </h1>
          <p className="text-xs text-stone-500 mt-0.5">
            Manage craft makers, set individual commission percentages, and monitor performance.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/admin/approvals"
            className="px-3.5 py-2 bg-amber-500 hover:bg-amber-600 text-stone-950 font-bold rounded-xl text-xs shadow-sm transition flex items-center gap-1.5"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Pending Approvals Queue</span>
          </Link>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-stone-200/80 p-5 shadow-sm">
          <span className="text-xs font-bold uppercase tracking-wider text-stone-500">
            Total Artisans
          </span>
          <div className="text-2xl font-bold text-stone-900 mt-2">
            {vendors.length} <span className="text-xs font-normal text-stone-500">verified stores</span>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-stone-200/80 p-5 shadow-sm">
          <span className="text-xs font-bold uppercase tracking-wider text-stone-500">
            Active GMV
          </span>
          <div className="text-2xl font-bold text-stone-900 mt-2">
            ₹{vendors.reduce((acc, v) => acc + (v.totalSales || 0), 0).toLocaleString()}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-stone-200/80 p-5 shadow-sm">
          <span className="text-xs font-bold uppercase tracking-wider text-stone-500">
            Artisan Orders
          </span>
          <div className="text-2xl font-bold text-stone-900 mt-2">
            {vendors.reduce((acc, v) => acc + (v.totalOrders || 0), 0)}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-stone-200/80 p-5 shadow-sm">
          <span className="text-xs font-bold uppercase tracking-wider text-stone-500">
            Avg Marketplace Commission
          </span>
          <div className="text-2xl font-bold text-amber-700 mt-2">
            {Math.round(vendors.reduce((acc, v) => acc + (v.commissionRate || 15), 0) / (vendors.length || 1))}%
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="bg-white rounded-2xl border border-stone-200/80 p-4 shadow-sm flex items-center justify-between">
        <div className="relative w-full sm:w-96">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
          <input
            type="text"
            placeholder="Search by store name, artisan, city, or craft type..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-xs rounded-xl border border-stone-200 text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-400 bg-stone-50/50"
          />
        </div>

        <span className="text-xs text-stone-500">
          Showing <strong>{filtered.length}</strong> artisans
        </span>
      </div>

      {/* Vendors Table / Cards */}
      <div className="space-y-4">
        {loading ? (
          <div className="bg-white rounded-2xl border border-stone-200 p-12 text-center text-xs text-stone-500">
            Loading vendors...
          </div>
        ) : filtered.length === 0 ? (
          <div className="bg-white rounded-2xl border border-stone-200 p-12 text-center text-xs text-stone-500">
            No vendors matching search.
          </div>
        ) : (
          filtered.map((vendor) => (
            <div
              key={vendor.id}
              className="bg-white rounded-2xl border border-stone-200/80 p-6 shadow-sm hover:border-amber-300 transition"
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                {/* Left: Vendor info */}
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-amber-50 border border-amber-200 text-amber-800 flex items-center justify-center shrink-0">
                    <Store className="w-7 h-7" />
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-lg font-bold text-stone-900">{vendor.storeName}</h3>
                      <span className="flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                        <CheckCircle2 className="w-3 h-3" />
                        Verified Artisan
                      </span>
                      <span className="flex items-center gap-1 text-[11px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200">
                        <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                        {vendor.rating || 4.9}
                      </span>
                    </div>

                    <p className="text-xs font-medium text-stone-600">
                      Craft Specialist: <strong className="text-stone-900">{vendor.craftCategory}</strong> • Owner: {vendor.ownerName}
                    </p>

                    <div className="flex items-center gap-4 text-xs text-stone-500 pt-1 flex-wrap">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-stone-400" />
                        {vendor.pickupAddress?.city}, {vendor.pickupAddress?.state}
                      </span>
                      <span className="flex items-center gap-1">
                        <Phone className="w-3.5 h-3.5 text-stone-400" />
                        {vendor.phone}
                      </span>
                      <span className="flex items-center gap-1">
                        <Mail className="w-3.5 h-3.5 text-stone-400" />
                        {vendor.email}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right: Commission & Impersonate Actions */}
                <div className="flex items-center gap-6 border-t lg:border-t-0 pt-4 lg:pt-0">
                  {/* Commission configuration */}
                  <div className="text-right">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-stone-500 block">
                      Platform Commission
                    </span>
                    {editingCommissionId === vendor.id ? (
                      <div className="flex items-center gap-1.5 mt-1 justify-end">
                        <input
                          type="number"
                          min="0"
                          max="80"
                          value={commissionDraft}
                          onChange={(e) => setCommissionDraft(e.target.value)}
                          className="w-16 px-2 py-1 text-xs font-bold text-stone-900 bg-white border border-stone-300 rounded-lg text-center focus:outline-none focus:ring-2 focus:ring-amber-400"
                        />
                        <button
                          onClick={() => handleSaveCommission(vendor.id)}
                          className="px-2 py-1 bg-emerald-600 text-white rounded-lg text-xs font-bold"
                        >
                          Save
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => {
                          setEditingCommissionId(vendor.id);
                          setCommissionDraft(vendor.commissionRate || 15);
                        }}
                        className="text-lg font-bold text-amber-700 hover:text-amber-800 flex items-center gap-1 justify-end group mt-0.5"
                        title="Click to edit commission percentage"
                      >
                        <span>{vendor.commissionRate || 15}%</span>
                        <Percent className="w-3.5 h-3.5 text-stone-400 group-hover:text-amber-700" />
                      </button>
                    )}
                    <span className="text-[10px] text-stone-400">Deducted at settlement</span>
                  </div>

                  <div className="h-8 w-px bg-stone-200 hidden sm:block" />

                  {/* Orders & Payout stats */}
                  <div className="text-right hidden sm:block">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-stone-500 block">
                      Total Sales
                    </span>
                    <span className="text-base font-bold text-stone-900">
                      ₹{(vendor.totalSales || 0).toLocaleString()}
                    </span>
                    <span className="text-[10px] text-stone-400 block">{vendor.totalOrders || 0} orders</span>
                  </div>

                  <div className="h-8 w-px bg-stone-200 hidden sm:block" />

                  {/* Switch to this vendor hub */}
                  <button
                    onClick={() => handleImpersonate(vendor)}
                    className="px-4 py-2.5 rounded-xl bg-stone-900 hover:bg-stone-800 text-white font-bold text-xs shadow-sm transition flex items-center gap-2"
                  >
                    <UserCheck className="w-4 h-4 text-amber-400" />
                    <span>Open Vendor Hub</span>
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
