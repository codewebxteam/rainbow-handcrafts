"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  CreditCard, 
  TrendingUp, 
  DollarSign, 
  CheckCircle2, 
  Clock, 
  Calendar, 
  Building2, 
  Download,
  ShieldCheck,
  ArrowUpRight,
  Store
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export default function VendorPaymentsPage() {
  const { vendorProfile } = useAuth();

  const totalSales = vendorProfile?.totalSales || 48500;
  const commissionRate = vendorProfile?.commissionRate || 15;
  const adminCommissionDeducted = Math.round(totalSales * (commissionRate / 100));
  const netBankTransferred = totalSales - adminCommissionDeducted;

  const settlements = [
    {
      id: "SETL-VND-8819",
      period: "1 Oct - 15 Oct 2026",
      grossSales: 21000,
      commissionAmount: Math.round(21000 * (commissionRate / 100)),
      netPayout: 21000 - Math.round(21000 * (commissionRate / 100)),
      status: "completed",
      paidDate: "16 Oct 2026",
      utr: "SBIN8829103847"
    },
    {
      id: "SETL-VND-8742",
      period: "16 Sep - 30 Sep 2026",
      grossSales: 27500,
      commissionAmount: Math.round(27500 * (commissionRate / 100)),
      netPayout: 27500 - Math.round(27500 * (commissionRate / 100)),
      status: "completed",
      paidDate: "01 Oct 2026",
      utr: "SBIN7728104921"
    }
  ];

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-700 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200">
              Flipkart Seller Settlements
            </span>
          </div>
          <h1 className="text-2xl font-serif font-bold text-stone-900 mt-1">
            Earnings &amp; Bank Settlements
          </h1>
          <p className="text-xs text-stone-500 mt-0.5">
            Transparent breakdown of your craft sales, platform commission deductions, and direct bank transfers.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/vendor/settings"
            className="px-3.5 py-2 rounded-xl border border-stone-200 bg-white hover:bg-stone-50 text-stone-800 text-xs font-bold shadow-sm transition flex items-center gap-1.5"
          >
            <Building2 className="w-3.5 h-3.5 text-stone-500" />
            <span>Update Bank Account</span>
          </Link>
        </div>
      </div>

      {/* Main KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="bg-white rounded-2xl border border-stone-200/80 p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-stone-500">
              Total Craft Sales (GMV)
            </span>
            <span className="w-8 h-8 rounded-xl bg-stone-100 text-stone-700 flex items-center justify-center font-bold text-xs">
              ₹
            </span>
          </div>
          <div className="text-3xl font-extrabold text-stone-900 mt-3">
            ₹{totalSales.toLocaleString()}
          </div>
          <p className="text-xs text-stone-500 mt-2">
            Customer purchases of your listed artisan pieces
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-stone-200/80 p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-stone-500">
              Platform Fee ({commissionRate}%)
            </span>
            <span className="w-8 h-8 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center font-bold text-xs">
              %
            </span>
          </div>
          <div className="text-3xl font-extrabold text-amber-700 mt-3">
            ₹{adminCommissionDeducted.toLocaleString()}
          </div>
          <p className="text-xs text-stone-500 mt-2">
            Rainbow admin fee for marketing, payments &amp; delivery
          </p>
        </div>

        <div className="bg-gradient-to-br from-emerald-600 to-emerald-700 text-white rounded-2xl p-6 shadow-md">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-100">
              Net Transferred to You
            </span>
            <span className="w-8 h-8 rounded-xl bg-white/20 text-white flex items-center justify-center font-bold text-xs">
              <CheckCircle2 className="w-4 h-4" />
            </span>
          </div>
          <div className="text-3xl font-extrabold text-white mt-3">
            ₹{netBankTransferred.toLocaleString()}
          </div>
          <p className="text-xs text-emerald-100 mt-2 font-medium">
            100% credited into your registered bank account
          </p>
        </div>
      </div>

      {/* Linked Bank Card */}
      <div className="bg-white rounded-2xl border border-stone-200/80 p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center shrink-0 border border-blue-200">
              <Building2 className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-stone-900 text-base">
                  {vendorProfile?.bankDetails?.bankName || "State Bank of India"}
                </h3>
                <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" />
                  Verified for Direct NEFT
                </span>
              </div>
              <div className="text-xs text-stone-600 space-y-0.5 mt-1">
                <p>A/C Holder: <strong className="text-stone-900">{vendorProfile?.bankDetails?.accountHolder || vendorProfile?.ownerName || "Rameshwar Prajapati"}</strong></p>
                <p>Account Number: <span className="font-mono">{vendorProfile?.bankDetails?.accountNumber || "912010048821901"}</span> • IFSC: <span className="font-mono">{vendorProfile?.bankDetails?.ifsc || "SBIN0001234"}</span></p>
              </div>
            </div>
          </div>

          <div className="text-right sm:border-l sm:border-stone-100 sm:pl-6">
            <span className="text-xs text-stone-500 block">Upcoming Payout Date</span>
            <span className="text-sm font-bold text-stone-900 block mt-0.5">31 October 2026</span>
            <span className="text-[11px] text-emerald-600 font-semibold block mt-1">Bi-Weekly Auto Transfer</span>
          </div>
        </div>
      </div>

      {/* Settlements History */}
      <div className="bg-white rounded-2xl border border-stone-200/80 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-stone-100 flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-stone-900">Settlement Payout Records</h2>
            <p className="text-xs text-stone-500">Bank transfer receipts &amp; UTR numbers</p>
          </div>
          <span className="text-xs font-semibold px-2.5 py-1 bg-stone-100 text-stone-700 rounded-lg">
            Total Batches: {settlements.length}
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-stone-50 border-b border-stone-200 text-stone-500 uppercase tracking-wider font-bold">
              <tr>
                <th className="py-3 px-6">Settlement ID</th>
                <th className="py-3 px-6">Sales Cycle</th>
                <th className="py-3 px-6 text-right">Gross GMV</th>
                <th className="py-3 px-6 text-right">Rainbow Commission</th>
                <th className="py-3 px-6 text-right">Net Transferred</th>
                <th className="py-3 px-6">Bank Reference (UTR)</th>
                <th className="py-3 px-6 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {settlements.map((s) => (
                <tr key={s.id} className="hover:bg-stone-50/50 transition">
                  <td className="py-4 px-6 font-mono font-medium text-stone-700">
                    {s.id}
                  </td>
                  <td className="py-4 px-6 text-stone-600 font-medium">
                    {s.period}
                  </td>
                  <td className="py-4 px-6 text-right font-bold text-stone-900">
                    ₹{s.grossSales.toLocaleString()}
                  </td>
                  <td className="py-4 px-6 text-right font-semibold text-amber-700">
                    -₹{s.commissionAmount.toLocaleString()}
                  </td>
                  <td className="py-4 px-6 text-right font-extrabold text-emerald-700">
                    ₹{s.netPayout.toLocaleString()}
                  </td>
                  <td className="py-4 px-6 font-mono text-stone-600 text-[11px]">
                    {s.utr}
                  </td>
                  <td className="py-4 px-6 text-center">
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 inline-flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" />
                      Paid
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
