import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";

export const DEFAULT_COUPONS = [
  {
    code: "RAINBOW10",
    type: "percentage",
    value: 10,
    minOrder: 1999,
    description: "Flat 10% instant off on handcrafted orders above ₹1,999.",
    tag: "ARTISAN SPECIAL",
    isActive: true,
  },
  {
    code: "CRAFT500",
    type: "flat",
    value: 500,
    minOrder: 3999,
    description: "₹500 flat discount for Rainbow Art & Craft members on orders above ₹3,999.",
    tag: "STUDIO OFFER",
    isActive: true,
  },
  {
    code: "FESTIVE15",
    type: "percentage",
    value: 15,
    minOrder: 4999,
    description: "Flat 15% discount on Diwali & Festive decor above ₹4,999.",
    tag: "FESTIVE SPECIAL",
    isActive: true,
  },
  {
    code: "ARTISAN EMI",
    type: "info",
    value: 0,
    minOrder: 0,
    description: "Zero interest monthly installments starting from ₹499/mo on select artworks.",
    tag: "FINANCING",
    isActive: true,
  },
];

export const DEFAULT_ANNOUNCEMENT =
  "✨ Rainbow Art & Craft Festive Showcase: Handcrafted Macrame, Terracotta, Resin Art & Home Decor | Free Express Delivery Across India ✨";

/**
 * Normalizes a coupon object into a consistent structure.
 */
export function normalizeCoupon(c) {
  if (!c) return null;
  const code = (c.code || "").toUpperCase().trim();
  let type = c.type;
  let value = Number(c.value);

  // If type or value wasn't explicitly saved (legacy format)
  if (!type || isNaN(value)) {
    if (code.includes("EMI") || c.isInfo) {
      type = "info";
      value = 0;
    } else if (typeof c.discount === "string" && c.discount.includes("%")) {
      type = "percentage";
      const match = c.discount.match(/(\d+(\.\d+)?)/);
      value = match ? parseFloat(match[1]) : 10;
    } else if (typeof c.discount === "string" && (c.discount.includes("₹") || /FLAT/i.test(c.discount))) {
      type = "flat";
      const match = c.discount.replace(/,/g, "").match(/(\d+)/);
      value = match ? parseInt(match[1], 10) : 500;
    } else {
      type = "percentage";
      value = 10;
    }
  }

  const minOrder = Number(c.minOrder) || 0;
  let description = c.description;
  if (!description) {
    if (type === "percentage") {
      description = minOrder > 0
        ? `Flat ${value}% instant off on orders above ₹${minOrder.toLocaleString("en-IN")}.`
        : `Flat ${value}% instant off sitewide.`;
    } else if (type === "flat") {
      description = minOrder > 0
        ? `₹${value.toLocaleString("en-IN")} flat discount on orders above ₹${minOrder.toLocaleString("en-IN")}.`
        : `₹${value.toLocaleString("en-IN")} flat discount sitewide.`;
    } else {
      description = "Special artisan privilege offer.";
    }
  }

  return {
    code,
    type, // "percentage" | "flat" | "info"
    value: Number(value) || 0,
    minOrder,
    description,
    tag: c.tag || "",
    isActive: c.isActive !== false,
  };
}

/**
 * Calculate the exact discount amount for a given coupon and order subtotal.
 */
export function calculateCouponDiscount(coupon, subtotal = 0) {
  if (!coupon || !coupon.isActive) return 0;
  if (coupon.type === "info") return 0;

  const minOrder = Number(coupon.minOrder) || 0;
  if (subtotal < minOrder) return 0;

  const val = Number(coupon.value) || 0;
  if (coupon.type === "percentage") {
    return Math.round((subtotal * val) / 100);
  } else if (coupon.type === "flat") {
    return Math.min(subtotal, Math.round(val));
  }
  return 0;
}

/**
 * Fetch promotions and coupons from Firestore settings/promotions,
 * with fallback to local storage and hardcoded defaults.
 */
export async function getPromotionsData() {
  let cached = null;
  if (typeof window !== "undefined") {
    try {
      const raw = localStorage.getItem("rainbow_promotions") || localStorage.getItem("mahasell_promotions");
      if (raw) cached = JSON.parse(raw);
    } catch (e) {
      // ignore
    }
  }

  try {
    const docRef = doc(db, "settings", "promotions");
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      const data = docSnap.data();
      const rawCoupons = Array.isArray(data.coupons) ? data.coupons : DEFAULT_COUPONS;
      const normalizedCoupons = rawCoupons.map(normalizeCoupon).filter(Boolean);
      const announcementText = data.announcementText || DEFAULT_ANNOUNCEMENT;

      const result = {
        coupons: normalizedCoupons,
        announcementText,
      };

      if (typeof window !== "undefined") {
        try {
          localStorage.setItem("rainbow_promotions", JSON.stringify(result));
        } catch (e) {
          // ignore
        }
      }

      return result;
    }
  } catch (err) {
    console.warn("Notice: Fetching promotions from Firestore:", err?.message || err);
  }

  if (cached && Array.isArray(cached.coupons)) {
    return {
      coupons: cached.coupons.map(normalizeCoupon).filter(Boolean),
      announcementText: cached.announcementText || DEFAULT_ANNOUNCEMENT,
    };
  }

  return {
    coupons: DEFAULT_COUPONS.map(normalizeCoupon),
    announcementText: DEFAULT_ANNOUNCEMENT,
  };
}
