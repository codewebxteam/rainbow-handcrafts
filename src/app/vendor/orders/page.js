"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  Package, 
  Search, 
  Filter, 
  Clock, 
  CheckCircle2, 
  Truck, 
  Printer, 
  Eye, 
  ArrowRight, 
  MapPin, 
  User, 
  Phone,
  Store,
  DollarSign,
  Download,
  AlertCircle
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";

const DEMO_VENDOR_ORDERS = [
  {
    id: "ORD-RB-98421",
    date: "23 Oct 2026, 11:20 AM",
    customer: {
      name: "Pooja Deshmukh",
      phone: "+91 98201 44512",
      address: "Flat 402, Green Meadows, Baner",
      city: "Pune",
      state: "Maharashtra",
      pincode: "411045"
    },
    product: {
      name: "Hand-Painted Terracotta Traditional Bell Wind Chime",
      sku: "RB-TC-BELL-04",
      quantity: 2,
      vendorUnitPrice: 650,
      adminCommissionPercent: 15,
      totalVendorPayout: 1300,
      customerPrice: 1498,
      image: "https://ik.imagekit.io/rainbowartz/Rainbow/Golden%20Hands,%20Painted%20Pot.webp"
    },
    status: "pending_dispatch", // pending_dispatch, in_transit, delivered
    awb: "DELHIVERY-774920194"
  },
  {
    id: "ORD-RB-98319",
    date: "21 Oct 2026, 04:15 PM",
    customer: {
      name: "Vikram Singhania",
      phone: "+91 97110 88291",
      address: "B-12, Sector 44",
      city: "Noida",
      state: "Uttar Pradesh",
      pincode: "201301"
    },
    product: {
      name: "Bohemian Handcrafted Macrame Hanging Cradle",
      sku: "RB-MC-CRDL-01",
      quantity: 1,
      vendorUnitPrice: 2200,
      adminCommissionPercent: 12,
      totalVendorPayout: 2200,
      customerPrice: 2530,
      image: "https://ik.imagekit.io/rainbowartz/Rainbow/Sunlit%20Boho%20Craft%20Studio%20Showcase.webp"
    },
    status: "in_transit",
    awb: "BLUEDART-883920193"
  },
  {
    id: "ORD-RB-98104",
    date: "18 Oct 2026, 02:40 PM",
    customer: {
      name: "Meera Nair",
      phone: "+91 94471 22904",
      address: "Rose Villa, Kowdiar",
      city: "Thiruvananthapuram",
      state: "Kerala",
      pincode: "695003"
    },
    product: {
      name: "Ocean Surf Epoxy Resin & Teakwood Platter",
      sku: "RB-RS-TRAY-09",
      quantity: 1,
      vendorUnitPrice: 1800,
      adminCommissionPercent: 18,
      totalVendorPayout: 1800,
      customerPrice: 2124,
      image: "https://ik.imagekit.io/rainbowartz/Rainbow/Handcrafted%20Floral%20Gift%20Box%20Still%20Life.webp"
    },
    status: "delivered",
    awb: "EKART-449102938"
  }
];

export default function VendorOrdersPage() {
  const { vendorProfile } = useAuth();
  const [orders, setOrders] = useState(DEMO_VENDOR_ORDERS);
  const [tab, setTab] = useState("all");
  const [search, setSearch] = useState("");
  const [packingSlipOrder, setPackingSlipOrder] = useState(null);

  const filteredOrders = orders.filter(order => {
    const matchesTab = 
      tab === "all" ? true :
      tab === "pending" ? order.status === "pending_dispatch" :
      tab === "shipped" ? order.status === "in_transit" :
      order.status === "delivered";

    const q = search.toLowerCase();
    const matchesSearch = 
      order.id.toLowerCase().includes(q) ||
      order.customer.name.toLowerCase().includes(q) ||
      order.product.name.toLowerCase().includes(q);

    return matchesTab && matchesSearch;
  });

  const handleMarkShipped = (orderId) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: "in_transit" } : o));
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-700 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200">
              Flipkart Seller Fulfillment Hub
            </span>
          </div>
          <h1 className="text-2xl font-serif font-bold text-stone-900 mt-1">
            Artisan Orders &amp; Dispatch
          </h1>
          <p className="text-xs text-stone-500 mt-0.5">
            Pack, print shipping labels, and track customer craft deliveries for {vendorProfile?.storeName || "your store"}.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-semibold px-3 py-2 bg-emerald-50 text-emerald-800 rounded-xl border border-emerald-200">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>Rainbow 100% Payout Protection Active</span>
        </div>
      </div>

      {/* Filter Tabs & Search */}
      <div className="bg-white rounded-2xl border border-stone-200/80 p-4 shadow-sm flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto">
          {[
            { id: "all", label: "All Orders", count: orders.length },
            { id: "pending", label: "To Dispatch", count: orders.filter(o => o.status === "pending_dispatch").length },
            { id: "shipped", label: "In Transit", count: orders.filter(o => o.status === "in_transit").length },
            { id: "delivered", label: "Delivered", count: orders.filter(o => o.status === "delivered").length },
          ].map(t => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 shrink-0 ${
                tab === t.id
                  ? "bg-amber-500 text-stone-950 shadow-xs"
                  : "bg-stone-100 text-stone-600 hover:bg-stone-200/70"
              }`}
            >
              <span>{t.label}</span>
              <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${
                tab === t.id ? "bg-amber-600 text-white" : "bg-white text-stone-700"
              }`}>
                {t.count}
              </span>
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-stone-400" />
          <input
            type="text"
            placeholder="Search order ID, buyer, product..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl border border-stone-200 bg-stone-50/50 text-stone-900 focus:outline-none focus:ring-2 focus:ring-amber-400"
          />
        </div>
      </div>

      {/* Orders List */}
      <div className="space-y-4">
        {filteredOrders.length === 0 ? (
          <div className="bg-white rounded-2xl border border-stone-200 p-12 text-center text-xs text-stone-500">
            No orders found under this tab.
          </div>
        ) : (
          filteredOrders.map((order) => (
            <div
              key={order.id}
              className="bg-white rounded-2xl border border-stone-200/80 p-5 shadow-sm hover:border-amber-300 transition"
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-stone-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center font-bold text-xs shrink-0">
                    <Package className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-sm text-stone-900">{order.id}</span>
                      <span className="text-[11px] text-stone-400">• {order.date}</span>
                    </div>
                    <span className="text-xs text-stone-500">Courier Tracking: {order.awb}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold flex items-center gap-1.5 ${
                    order.status === "pending_dispatch"
                      ? "bg-amber-100 text-amber-900 border border-amber-200"
                      : order.status === "in_transit"
                      ? "bg-blue-50 text-blue-800 border border-blue-200"
                      : "bg-emerald-50 text-emerald-800 border border-emerald-200"
                  }`}>
                    {order.status === "pending_dispatch" && <Clock className="w-3.5 h-3.5 text-amber-600" />}
                    {order.status === "in_transit" && <Truck className="w-3.5 h-3.5 text-blue-600" />}
                    {order.status === "delivered" && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />}
                    <span className="capitalize">{order.status.replace("_", " ")}</span>
                  </span>

                  <button
                    onClick={() => setPackingSlipOrder(order)}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-xl border border-stone-200 hover:bg-stone-50 text-stone-700 text-xs font-semibold transition"
                  >
                    <Printer className="w-3.5 h-3.5 text-stone-500" />
                    <span>Packing Slip</span>
                  </button>
                </div>
              </div>

              {/* Order Content */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 pt-4">
                {/* Product Info (6 cols) */}
                <div className="lg:col-span-6 flex gap-3">
                  <div className="w-16 h-16 rounded-xl overflow-hidden border border-stone-200 shrink-0 bg-stone-100">
                    <img src={order.product.image} alt={order.product.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-xs font-bold text-stone-900 line-clamp-1">{order.product.name}</h4>
                    <span className="text-[11px] text-stone-500 block">SKU: {order.product.sku} • Qty: {order.product.quantity}</span>
                    <span className="text-xs font-bold text-stone-900 mt-1 block">
                      Vendor Unit Price: ₹{order.product.vendorUnitPrice}
                    </span>
                  </div>
                </div>

                {/* Buyer / Shipping Address (3 cols) */}
                <div className="lg:col-span-3 text-xs space-y-0.5">
                  <span className="font-bold text-stone-700 block">Ship To:</span>
                  <p className="font-medium text-stone-900">{order.customer.name}</p>
                  <p className="text-stone-500 text-[11px] line-clamp-2">
                    {order.customer.address}, {order.customer.city}, {order.customer.state} - {order.customer.pincode}
                  </p>
                  <p className="text-stone-500 text-[11px]">Phone: {order.customer.phone}</p>
                </div>

                {/* Net Vendor Payout (3 cols) */}
                <div className="lg:col-span-3 bg-stone-50 rounded-xl p-3 flex flex-col justify-between border border-stone-200/80">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-stone-500">Your Net Payout:</span>
                    <span className="font-bold text-emerald-700 text-base">
                      ₹{order.product.totalVendorPayout.toLocaleString()}
                    </span>
                  </div>
                  <div className="text-[10px] text-stone-400">
                    Platform commission ({order.product.adminCommissionPercent}%) already retained
                  </div>

                  {order.status === "pending_dispatch" && (
                    <button
                      onClick={() => handleMarkShipped(order.id)}
                      className="mt-2 w-full py-1.5 px-3 bg-amber-500 hover:bg-amber-600 text-stone-950 font-bold rounded-lg text-xs shadow-2xs transition flex items-center justify-center gap-1.5"
                    >
                      <Truck className="w-3.5 h-3.5" />
                      <span>Ready for Pickup</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Flipkart Style Packing Slip Modal */}
      {packingSlipOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/40 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl max-w-xl w-full p-6 shadow-2xl border border-stone-200 space-y-4 animate-scale-up">
            <div className="flex items-center justify-between border-b border-stone-200 pb-3">
              <div className="flex items-center gap-2">
                <Store className="w-5 h-5 text-amber-600" />
                <h3 className="font-bold text-stone-900 text-base">Artisan Dispatch Slip</h3>
              </div>
              <button
                onClick={() => setPackingSlipOrder(null)}
                className="text-stone-400 hover:text-stone-700 font-bold text-lg"
              >
                ×
              </button>
            </div>

            {/* Printable Slip Content */}
            <div className="border border-stone-300 rounded-xl p-4 space-y-4 bg-stone-50/40 font-mono text-xs">
              <div className="flex justify-between items-start border-b border-stone-200 pb-3">
                <div>
                  <h4 className="font-bold text-sm text-stone-950">RAINBOW ART &amp; CRAFT</h4>
                  <p className="text-[11px] text-stone-600">Multi-Vendor Marketplace Network</p>
                </div>
                <div className="text-right">
                  <span className="font-bold text-stone-900">{packingSlipOrder.id}</span>
                  <p className="text-[10px] text-stone-500">{packingSlipOrder.date}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-[11px]">
                <div className="bg-white p-2.5 rounded-lg border border-stone-200">
                  <span className="font-bold text-stone-700 block mb-1">SHIPPED FROM (ARTISAN):</span>
                  <p className="font-semibold text-stone-900">{vendorProfile?.storeName || "Mitti Kala Terracotta Works"}</p>
                  <p className="text-stone-600">{vendorProfile?.pickupAddress?.street || "Kumbhar Wada"}</p>
                  <p className="text-stone-600">{vendorProfile?.pickupAddress?.city || "Jaipur"}, {vendorProfile?.pickupAddress?.state || "Rajasthan"}</p>
                </div>

                <div className="bg-white p-2.5 rounded-lg border border-stone-200">
                  <span className="font-bold text-stone-700 block mb-1">DELIVER TO (CUSTOMER):</span>
                  <p className="font-semibold text-stone-900">{packingSlipOrder.customer.name}</p>
                  <p className="text-stone-600">{packingSlipOrder.customer.address}</p>
                  <p className="text-stone-600">{packingSlipOrder.customer.city}, {packingSlipOrder.customer.pincode}</p>
                  <p className="text-stone-600">Ph: {packingSlipOrder.customer.phone}</p>
                </div>
              </div>

              <div className="border border-stone-200 rounded-lg overflow-hidden bg-white">
                <table className="w-full text-left text-[11px]">
                  <thead className="bg-stone-100 text-stone-600 uppercase font-bold">
                    <tr>
                      <th className="p-2">Item</th>
                      <th className="p-2 text-center">Qty</th>
                      <th className="p-2 text-right">Vendor Price</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="p-2">{packingSlipOrder.product.name}</td>
                      <td className="p-2 text-center">{packingSlipOrder.product.quantity}</td>
                      <td className="p-2 text-right">₹{packingSlipOrder.product.totalVendorPayout}</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="text-[10px] text-stone-500 text-center pt-1">
                Handcrafted with love by verified Indian artisans • Thank you for supporting indigenous crafts!
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => window.print()}
                className="px-4 py-2 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-sm"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print Shipping Label</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
