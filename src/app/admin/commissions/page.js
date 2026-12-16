"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  Percent, 
  TrendingUp, 
  DollarSign, 
  ArrowUpRight, 
  Store, 
  Calendar, 
  CreditCard, 
  CheckCircle2, 
  Clock,
  Download,
  Filter
} from "lucide-react";
import { SEED_VENDORS } from "@/lib/multiVendor";

const RECENT_SETTLEMENTS = [
  {
    id: "SETL-2026-1001",
    vendorName: "Mitti Kala Terracotta Works",
    period: "1 Oct - 15 Oct 2026",
    gmv: 24500,
    commissionRate: 15,
    commissionAmount: 3675,
    netPayout: 20825,
    status: "settled",
    payoutDate: "16 Oct 2026",
    utr: "SBIN9281038472"
  },
  {
    id: "SETL-2026-1002",
    vendorName: "Boho Knots & Cotton Studio",
    period: "1 Oct - 15 Oct 2026",
    gmv: 38200,
    commissionRate: 12,
    commissionAmount: 4584,
    netPayout: 33616,
    status: "settled",
    payoutDate: "16 Oct 2026",
    utr: "HDFC8810293847"
  },
  {
    id: "SETL-2026-1003",
    vendorName: "Ocean Aura Resin & Glass",
    period: "1 Oct - 15 Oct 2026",
    gmv: 46000,
    commissionRate: 18,
    commissionAmount: 8280,
    netPayout: 37720,
    status: "processing",
    payoutDate: "24 Oct 2026",
    utr: "Pending NEFT"
  }
];

export default function AdminCommissionsPage() {
  const [filter, setFilter] = useState("all");

  const totalGMV = SEED_VENDORS.reduce((acc, v) => acc + v.totalSales, 0);
  const totalCommission = Math.round(SEED_VENDORS.reduce((acc, v) => acc + (v.totalSales * (v.commissionRate / 100)), 0));
  const totalArtisanPayouts = totalGMV - totalCommission;

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-700 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200">
              Flipkart-Style Marketplace Ledger
            </span>
          </div>
          <h1 className="text-2xl font-serif font-bold text-stone-900 mt-1">
            Platform Commissions & Settlements
          </h1>
          <p className="text-xs text-stone-500 mt-0.5">
            Real-time split of Gross Marketplace Value, Rainbow platform commission earnings, and artisan net payouts.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/admin/approvals"
            className="px-3.5 py-2 bg-amber-500 hover:bg-amber-600 text-stone-950 font-bold rounded-xl text-xs shadow-sm transition"
          >
            Review New Products
          </Link>
        </div>
      </div>

      {/* Main KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="bg-white rounded-2xl border border-stone-200/80 p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-stone-500">
              Gross Merchandise Value (GMV)
            </span>
            <span className="w-8 h-8 rounded-xl bg-stone-100 text-stone-700 flex items-center justify-center font-bold text-xs">
              ₹
            </span>
          </div>
          <div className="text-3xl font-extrabold text-stone-900 mt-3">
            ₹{totalGMV.toLocaleString()}
          </div>
          <p className="text-xs text-stone-500 mt-2">
            Total sales generated across all artisan vendors
          </p>
        </div>

        <div className="bg-gradient-to-br from-amber-500 to-amber-600 text-stone-950 rounded-2xl p-6 shadow-md">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-stone-900/80">
              Rainbow Platform Revenue
            </span>
            <span className="w-8 h-8 rounded-xl bg-stone-950/10 text-stone-950 flex items-center justify-center font-bold text-xs">
              %
            </span>
          </div>
          <div className="text-3xl font-extrabold text-stone-950 mt-3">
            ₹{totalCommission.toLocaleString()}
          </div>
          <p className="text-xs text-stone-900/80 mt-2 font-medium">
            Retained admin commissions (~15.2% avg marketplace cut)
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-stone-200/80 p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-stone-500">
              Net Artisan Payouts
            </span>
            <span className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold text-xs">
              <CheckCircle2 className="w-4 h-4" />
            </span>
          </div>
          <div className="text-3xl font-extrabold text-emerald-700 mt-3">
            ₹{totalArtisanPayouts.toLocaleString()}
          </div>
          <p className="text-xs text-stone-500 mt-2">
            100% credited to verified maker bank accounts
          </p>
        </div>
      </div>

      {/* Artisan Breakdown Table */}
      <div className="bg-white rounded-2xl border border-stone-200/80 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-stone-100 flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-stone-900">Commission Earnings by Artisan Store</h2>
            <p className="text-xs text-stone-500">Performance split per seller</p>
          </div>
          <span className="text-xs font-semibold px-2.5 py-1 bg-stone-100 text-stone-700 rounded-lg">
            Active Artisans: {SEED_VENDORS.length}
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-stone-50 border-b border-stone-200 text-stone-500 uppercase tracking-wider font-bold">
              <tr>
                <th className="py-3 px-6">Artisan Store</th>
                <th className="py-3 px-6">Craft Domain</th>
                <th className="py-3 px-6 text-right">Gross Sales</th>
                <th className="py-3 px-6 text-center">Comm. Rate</th>
                <th className="py-3 px-6 text-right">Rainbow Commission</th>
                <th className="py-3 px-6 text-right">Net Artisan Payout</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {SEED_VENDORS.map((v) => {
                const commission = Math.round(v.totalSales * (v.commissionRate / 100));
                const payout = v.totalSales - commission;
                return (
                  <tr key={v.id} className="hover:bg-stone-50/50 transition">
                    <td className="py-4 px-6 font-bold text-stone-900">
                      <div className="flex items-center gap-2">
                        <Store className="w-4 h-4 text-amber-600" />
                        <span>{v.storeName}</span>
                      </div>
                      <span className="text-[11px] font-normal text-stone-500">{v.ownerName}</span>
                    </td>
                    <td className="py-4 px-6 text-stone-600 font-medium">
                      {v.craftCategory}
                    </td>
                    <td className="py-4 px-6 text-right font-bold text-stone-900">
                      ₹{v.totalSales.toLocaleString()}
                    </td>
                    <td className="py-4 px-6 text-center">
                      <span className="px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 font-bold border border-amber-200">
                        {v.commissionRate}%
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right font-bold text-amber-700">
                      ₹{commission.toLocaleString()}
                    </td>
                    <td className="py-4 px-6 text-right font-bold text-emerald-700">
                      ₹{payout.toLocaleString()}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Settlements History */}
      <div className="bg-white rounded-2xl border border-stone-200/80 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-stone-100 flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-stone-900">Bi-Weekly Settlement Batches</h2>
            <p className="text-xs text-stone-500">Automated NEFT/RTGS bank transfers to artisans</p>
          </div>
          <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
            Next Cycle: 31 Oct 2026
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-stone-50 border-b border-stone-200 text-stone-500 uppercase tracking-wider font-bold">
              <tr>
                <th className="py-3 px-6">Batch ID</th>
                <th className="py-3 px-6">Artisan Store</th>
                <th className="py-3 px-6">Cycle</th>
                <th className="py-3 px-6 text-right">Gross GMV</th>
                <th className="py-3 px-6 text-right">Commission</th>
                <th className="py-3 px-6 text-right">Net Transferred</th>
                <th className="py-3 px-6 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {RECENT_SETTLEMENTS.map((s) => (
                <tr key={s.id} className="hover:bg-stone-50/50 transition">
                  <td className="py-4 px-6 font-mono font-medium text-stone-600">
                    {s.id}
                  </td>
                  <td className="py-4 px-6 font-bold text-stone-900">
                    {s.vendorName}
                  </td>
                  <td className="py-4 px-6 text-stone-600">
                    {s.period}
                  </td>
                  <td className="py-4 px-6 text-right font-medium text-stone-900">
                    ₹{s.gmv.toLocaleString()}
                  </td>
                  <td className="py-4 px-6 text-right font-semibold text-amber-700">
                    ₹{s.commissionAmount.toLocaleString()}
                  </td>
                  <td className="py-4 px-6 text-right font-bold text-emerald-700">
                    ₹{s.netPayout.toLocaleString()}
                  </td>
                  <td className="py-4 px-6 text-center">
                    <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold inline-flex items-center gap-1 ${
                      s.status === "settled"
                        ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                        : "bg-amber-50 text-amber-700 border border-amber-200"
                    }`}>
                      {s.status === "settled" ? <CheckCircle2 className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                      <span className="capitalize">{s.status}</span>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
