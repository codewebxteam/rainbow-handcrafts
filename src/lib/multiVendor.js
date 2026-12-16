import { 
  collection, 
  getDocs, 
  getDoc, 
  doc, 
  addDoc, 
  updateDoc, 
  setDoc, 
  query, 
  where, 
  orderBy, 
  serverTimestamp 
} from "firebase/firestore";
import { db } from "@/lib/firebase";

// Default seed vendors for immediate rich demonstration
export const SEED_VENDORS = [
  {
    id: "vnd-terracotta-clay",
    userId: "user-vnd-1",
    storeName: "Mitti Kala Terracotta Works",
    slug: "mitti-kala-terracotta",
    ownerName: "Rameshwar Prajapati",
    email: "rameshwar@mittikala.crafts",
    phone: "+91 9829012345",
    pickupAddress: {
      street: "Plot 12, Kumbhar Wada, Sanganer",
      city: "Jaipur",
      state: "Rajasthan",
      pincode: "302029"
    },
    bankDetails: {
      accountHolder: "Rameshwar Prajapati",
      accountNumber: "912010048821901",
      ifsc: "SBIN0001234",
      bankName: "State Bank of India"
    },
    commissionRate: 15, // 15% default admin commission
    status: "approved",
    rating: 4.9,
    craftCategory: "Terracotta & Pottery",
    totalSales: 48500,
    totalOrders: 32,
    createdAt: "2026-06-15"
  },
  {
    id: "vnd-boho-macrame",
    userId: "user-vnd-2",
    storeName: "Boho Knots & Cotton Studio",
    slug: "boho-knots-studio",
    ownerName: "Sunita Sharma",
    email: "sunita@bohoknots.in",
    phone: "+91 9412098765",
    pickupAddress: {
      street: "Lane 4, Tapovan Hills",
      city: "Rishikesh",
      state: "Uttarakhand",
      pincode: "249192"
    },
    bankDetails: {
      accountHolder: "Sunita Sharma",
      accountNumber: "5010022399104",
      ifsc: "HDFC0000456",
      bankName: "HDFC Bank"
    },
    commissionRate: 12, // 12% admin commission
    status: "approved",
    rating: 4.8,
    craftCategory: "Handwoven Macrame & Fiber Art",
    totalSales: 74200,
    totalOrders: 49,
    createdAt: "2026-07-20"
  },
  {
    id: "vnd-resin-art",
    userId: "user-vnd-3",
    storeName: "Ocean Aura Resin & Glass",
    slug: "ocean-aura-resin",
    ownerName: "Ananya Joshi",
    email: "ananya@oceanresin.crafts",
    phone: "+91 9890145678",
    pickupAddress: {
      street: "Studio 2B, Koregaon Park",
      city: "Pune",
      state: "Maharashtra",
      pincode: "411001"
    },
    bankDetails: {
      accountHolder: "Ananya Joshi",
      accountNumber: "023901509923",
      ifsc: "ICIC0000239",
      bankName: "ICICI Bank"
    },
    commissionRate: 18, // 18% admin commission
    status: "approved",
    rating: 4.9,
    craftCategory: "Resin Art Clocks & Geode Decor",
    totalSales: 92000,
    totalOrders: 28,
    createdAt: "2026-08-10"
  }
];

// Seed sample pending products for the Admin Approval workflow
export const SEED_PENDING_APPROVAL_PRODUCTS = [
  {
    id: "pend-macrame-swing",
    slug: "boho-handcrafted-macrame-hanging-cradle",
    name: "Bohemian Handcrafted Macrame Hanging Cradle",
    tagline: "Heavy duty 100% organic cotton cord with seasoned mango wood base",
    category: "handmade-decor",
    categoryName: "Home Decor",
    subcategory: "macrame-wall-decor",
    subcategoryName: "Macrame Decor",
    vendorId: "vnd-boho-macrame",
    vendorName: "Boho Knots & Cotton Studio",
    vendorPrice: 2200, // Vendor wants ₹2,200 payout
    adminCommissionPercent: 15,
    suggestedPrice: 2530, // 2200 + 15% (330)
    originalPrice: 3499,
    stock: 8,
    dimensions: "24 × 18 inches • Capacity 15 kg",
    materials: "100% Pure Twisted Cotton, Seasoned Mango Wood",
    description: "Handcrafted macrame cradle woven by rural Himalayan artisans. Perfect for indoor living corners, balconies, and bohemian nurseries.",
    images: [
      "https://ik.imagekit.io/rainbowartz/Rainbow/Sunlit%20Boho%20Craft%20Studio%20Showcase.webp?updatedAt=1792652327980"
    ],
    status: "pending_approval",
    submittedAt: "2026-10-22T10:30:00Z"
  },
  {
    id: "pend-terracotta-windchime",
    slug: "hand-painted-terracotta-bell-chime",
    name: "Hand-Painted Terracotta Traditional Bell Wind Chime",
    tagline: "Acoustic earthen bells glazed with organic mineral pigments",
    category: "handmade-decor",
    categoryName: "Home Decor",
    subcategory: "terracotta-planters",
    subcategoryName: "Terracotta Art",
    vendorId: "vnd-terracotta-clay",
    vendorName: "Mitti Kala Terracotta Works",
    vendorPrice: 650, // Vendor wants ₹650 payout
    adminCommissionPercent: 15,
    suggestedPrice: 749, // 650 + 15% (98) rounded
    originalPrice: 1199,
    stock: 25,
    dimensions: "18 inches height • 4 earthen bells",
    materials: "Kiln-Fired Terracotta Clay, Jute Cord, Brass Beads",
    description: "Soothing melodious earthen bells painted with traditional Madhubani motifs. Creates gentle acoustic resonance in garden nooks and verandas.",
    images: [
      "https://ik.imagekit.io/rainbowartz/Rainbow/Golden%20Hands,%20Painted%20Pot.webp?updatedAt=1792652325323"
    ],
    status: "pending_approval",
    submittedAt: "2026-10-23T08:15:00Z"
  },
  {
    id: "pend-resin-tray",
    slug: "ocean-surf-epoxy-resin-serving-tray",
    name: "Ocean Surf Epoxy Resin & Teakwood Platter",
    tagline: "3D layered ocean waves with gold leaf foiling on aged teakwood",
    category: "home-living",
    categoryName: "Home & Living",
    subcategory: "resin-art-clocks",
    subcategoryName: "Resin Decor",
    vendorId: "vnd-resin-art",
    vendorName: "Ocean Aura Resin & Glass",
    vendorPrice: 1800, // Vendor wants ₹1,800 payout
    adminCommissionPercent: 18,
    suggestedPrice: 2124, // 1800 + 18% (324)
    originalPrice: 2899,
    stock: 10,
    dimensions: "14 × 10 inches • Thickness 1 inch",
    materials: "Food-Safe Crystal Clear Epoxy, Reclaimed Teakwood",
    description: "Stunning handcrafted serving tray capturing the raw energy of ocean waves crashing on sand. Sealed with food-safe non-toxic topcoat.",
    images: [
      "https://ik.imagekit.io/rainbowartz/Rainbow/Handcrafted%20Floral%20Gift%20Box%20Still%20Life.webp?updatedAt=1792652325552"
    ],
    status: "pending_approval",
    submittedAt: "2026-10-23T09:45:00Z"
  }
];

// Helper: Calculate final customer price from vendor payout price + commission percentage
export function calculateMarketplacePrice(vendorPrice, commissionPercent) {
  const vPrice = Number(vendorPrice) || 0;
  const commPct = Number(commissionPercent) || 0;
  const commAmount = Math.round((vPrice * commPct) / 100);
  return {
    vendorPrice: vPrice,
    commissionPercent: commPct,
    commissionAmount: commAmount,
    sellingPrice: vPrice + commAmount
  };
}

// Fetch all vendors (Firestore with fallback to SEED_VENDORS)
export async function getVendorsList() {
  try {
    const snap = await getDocs(collection(db, "vendors"));
    if (!snap.empty) {
      const liveList = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      // Combine with seeds for unique IDs
      const ids = new Set(liveList.map(v => v.id));
      const combined = [...liveList, ...SEED_VENDORS.filter(s => !ids.has(s.id))];
      return combined;
    }
  } catch (err) {
    console.warn("Notice: Fetching vendors from Firestore:", err?.message || err);
  }
  return SEED_VENDORS;
}

// Fetch single vendor by ID or slug
export async function getVendorById(vendorId) {
  try {
    const docRef = doc(db, "vendors", vendorId);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() };
    }
  } catch (err) {}
  return SEED_VENDORS.find(v => v.id === vendorId || v.slug === vendorId) || null;
}

// Register a new vendor / seller
export async function registerVendor(vendorData) {
  const slug = (vendorData.storeName || "vendor")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  const payload = {
    ...vendorData,
    slug,
    commissionRate: vendorData.commissionRate || 15,
    status: "approved", // auto-approve for immediate testing / on-boarding
    rating: 5.0,
    totalSales: 0,
    totalOrders: 0,
    createdAt: serverTimestamp()
  };

  try {
    const docRef = await addDoc(collection(db, "vendors"), payload);
    return { id: docRef.id, ...payload };
  } catch (err) {
    console.warn("Notice: Adding vendor to Firestore:", err?.message || err);
    // Return with generated ID
    return { id: `vnd-${Date.now()}`, ...payload };
  }
}

// Fetch all pending products awaiting Super Admin approval
export async function getPendingApprovalProducts() {
  try {
    const q = query(collection(db, "products"), where("status", "==", "pending_approval"));
    const snap = await getDocs(q);
    const livePending = snap.docs.map(d => ({ id: d.id, ...d.data() }));
    
    // Merge with seeds if not present
    const liveIds = new Set(livePending.map(p => p.id));
    const merged = [...livePending, ...SEED_PENDING_APPROVAL_PRODUCTS.filter(s => !liveIds.has(s.id))];
    return merged;
  } catch (err) {
    console.warn("Notice: Fetching pending approvals:", err?.message || err);
    return SEED_PENDING_APPROVAL_PRODUCTS;
  }
}

// Super Admin: Approve a vendor's product with set Commission Percentage
export async function approveVendorProduct(productId, commissionPercent, customSellingPrice = null) {
  try {
    // 1. Get current product data
    let currentProd = null;
    const docRef = doc(db, "products", productId);
    const snap = await getDoc(docRef);
    
    if (snap.exists()) {
      currentProd = snap.data();
    } else {
      currentProd = SEED_PENDING_APPROVAL_PRODUCTS.find(p => p.id === productId);
    }

    if (!currentProd) {
      throw new Error("Product not found");
    }

    const vendorPrice = Number(currentProd.vendorPrice || currentProd.price || 500);
    const commPct = Number(commissionPercent) || 15;
    const commAmount = Math.round((vendorPrice * commPct) / 100);
    const finalPrice = customSellingPrice ? Number(customSellingPrice) : (vendorPrice + commAmount);

    const updatePayload = {
      price: finalPrice,
      vendorPrice: vendorPrice,
      adminCommissionPercent: commPct,
      adminCommissionAmount: commAmount,
      status: "approved",
      approvedAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    };

    if (snap.exists()) {
      await updateDoc(docRef, updatePayload);
    } else {
      // Create new doc in Firestore for the approved seed product
      await setDoc(docRef, {
        ...currentProd,
        ...updatePayload
      });
    }

    return { success: true, finalPrice, commissionAmount: commAmount };
  } catch (err) {
    console.error("Error approving product:", err);
    throw err;
  }
}

// Super Admin: Reject a vendor's product with reason
export async function rejectVendorProduct(productId, rejectionReason) {
  try {
    const docRef = doc(db, "products", productId);
    const snap = await getDoc(docRef);

    const updatePayload = {
      status: "rejected",
      rejectionReason: rejectionReason || "Does not meet artisan craft specifications",
      updatedAt: serverTimestamp()
    };

    if (snap.exists()) {
      await updateDoc(docRef, updatePayload);
    } else {
      const seedProd = SEED_PENDING_APPROVAL_PRODUCTS.find(p => p.id === productId);
      if (seedProd) {
        await setDoc(docRef, { ...seedProd, ...updatePayload });
      }
    }

    return { success: true };
  } catch (err) {
    console.error("Error rejecting product:", err);
    throw err;
  }
}
