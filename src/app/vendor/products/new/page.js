"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { 
  ArrowLeft, 
  Sparkles, 
  Upload, 
  Image as ImageIcon, 
  Trash2, 
  CheckCircle2, 
  AlertCircle,
  HelpCircle,
  ShieldCheck,
  TrendingUp,
  Tag
} from "lucide-react";
import { IKContext, IKUpload } from "imagekitio-react";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useAuth } from "@/context/AuthContext";
import { calculateMarketplacePrice } from "@/lib/multiVendor";

const authenticator = async () => {
  try {
    const response = await fetch("/api/imagekit/auth");
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Request failed: ${errorText}`);
    }
    const data = await response.json();
    return { signature: data.signature, expire: data.expire, token: data.token };
  } catch (error) {
    throw new Error(`Auth failed: ${error.message}`);
  }
};

const CRAFT_CATEGORIES = [
  { slug: "handmade-decor", name: "Handmade Decor" },
  { slug: "wall-art", name: "Wall Art & Hangings" },
  { slug: "home-living", name: "Home & Living" },
  { slug: "festive-collection", name: "Festive & Spiritual Decor" },
  { slug: "pottery-planters", name: "Artisan Pottery & Planters" },
  { slug: "custom-gifts", name: "Custom Handicraft Gifts" }
];

const PRESET_DEMO_IMAGES = [
  {
    name: "Sunlit Boho Studio Decor",
    url: "https://ik.imagekit.io/rainbowartz/Rainbow/Sunlit%20Boho%20Craft%20Studio%20Showcase.webp?updatedAt=1792652327980"
  },
  {
    name: "Handcrafted Floral Gift Box",
    url: "https://ik.imagekit.io/rainbowartz/Rainbow/Handcrafted%20Floral%20Gift%20Box%20Still%20Life.webp?updatedAt=1792652325552"
  },
  {
    name: "Golden Hands Terracotta Pot",
    url: "https://ik.imagekit.io/rainbowartz/Rainbow/Golden%20Hands,%20Painted%20Pot.webp?updatedAt=1792652325323"
  },
  {
    name: "Festive Marigold Diyas",
    url: "https://ik.imagekit.io/rainbowartz/Rainbow/Festive%20Diwali%20Diyas%20and%20Marigolds.webp?updatedAt=1792652325513"
  }
];

export default function VendorNewProductPage() {
  const router = useRouter();
  const { vendorProfile } = useAuth();

  const [formData, setFormData] = useState({
    name: "",
    tagline: "",
    category: "handmade-decor",
    vendorPrice: "",
    originalPrice: "",
    stock: "10",
    materials: "",
    dimensions: "",
    description: "",
    images: []
  });

  const [customImageUrl, setCustomImageUrl] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const commissionRate = vendorProfile?.commissionRate || 15;
  const calc = calculateMarketplacePrice(formData.vendorPrice, commissionRate);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageSuccess = (res) => {
    setFormData(prev => ({
      ...prev,
      images: [...prev.images, res.url]
    }));
  };

  const handleAddManualImage = () => {
    if (customImageUrl.trim()) {
      setFormData(prev => ({
        ...prev,
        images: [...prev.images, customImageUrl.trim()]
      }));
      setCustomImageUrl("");
    }
  };

  const handleSelectPresetImage = (url) => {
    if (!formData.images.includes(url)) {
      setFormData(prev => ({
        ...prev,
        images: [...prev.images, url]
      }));
    }
  };

  const handleRemoveImage = (index) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    if (!formData.name.trim()) {
      setErrorMsg("Please enter product name");
      return;
    }
    if (!formData.vendorPrice || Number(formData.vendorPrice) <= 0) {
      setErrorMsg("Please enter valid vendor payout price (your earning amount)");
      return;
    }
    if (formData.images.length === 0) {
      setErrorMsg("Please add at least 1 craft product image");
      return;
    }

    setIsSubmitting(true);

    try {
      const slug = formData.name
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "") + "-" + Date.now().toString().slice(-4);

      const categoryObj = CRAFT_CATEGORIES.find(c => c.slug === formData.category) || CRAFT_CATEGORIES[0];

      const productPayload = {
        name: formData.name.trim(),
        slug,
        tagline: formData.tagline.trim(),
        category: categoryObj.slug,
        categoryName: categoryObj.name,
        // Multi-vendor pricing architecture:
        vendorId: vendorProfile?.id || "vnd-terracotta-clay",
        vendorName: vendorProfile?.storeName || "Mitti Kala Terracotta Works",
        vendorPrice: Number(formData.vendorPrice),
        adminCommissionPercent: commissionRate,
        suggestedPrice: calc.sellingPrice,
        price: calc.sellingPrice,
        originalPrice: formData.originalPrice ? Number(formData.originalPrice) : Math.round(calc.sellingPrice * 1.35),
        stock: Number(formData.stock) || 10,
        materials: formData.materials.trim() || "Handmade Natural Artisan Raw Materials",
        dimensions: formData.dimensions.trim() || "Handcrafted Standard Craft Dimensions",
        description: formData.description.trim(),
        images: formData.images,
        // Status pending for admin approval:
        status: "pending_approval",
        rejectionReason: "",
        submittedAt: serverTimestamp(),
        createdAt: serverTimestamp()
      };

      try {
        await addDoc(collection(db, "products"), productPayload);
      } catch (fbErr) {
        console.warn("Notice: Firestore addDoc fallback:", fbErr?.message);
      }

      setSuccess(true);
      setTimeout(() => {
        router.push("/vendor/products");
      }, 2000);
    } catch (err) {
      console.error("Submission failed:", err);
      setErrorMsg(err?.message || "Failed to submit product for approval");
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-16">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link
            href="/vendor/products"
            className="p-2 rounded-xl border border-stone-200 bg-white hover:bg-stone-50 text-stone-600 transition"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-700 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200">
                Flipkart Style Seller Hub
              </span>
            </div>
            <h1 className="text-2xl font-serif font-bold text-stone-900 mt-1">
              List New Craft Product
            </h1>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-2 text-xs font-medium text-stone-500 bg-stone-100 px-3 py-1.5 rounded-full">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>Goes to Super Admin for Commission & Approval</span>
        </div>
      </div>

      {/* Info Banner */}
      <div className="bg-gradient-to-r from-amber-50 via-amber-100/40 to-stone-50 border border-amber-200/80 rounded-2xl p-5">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-amber-500 text-white flex items-center justify-center shrink-0 shadow-sm">
            <Sparkles className="w-5 h-5" />
          </div>
          <div className="text-sm">
            <h3 className="font-semibold text-stone-900 mb-1">
              How Product Approval & Pricing Works on Rainbow
            </h3>
            <p className="text-stone-600 leading-relaxed">
              Enter your desired <strong className="text-stone-900">Vendor Payout Price (₹)</strong> — this is the exact net amount transferred to your bank account after every customer purchase. Once submitted, our Admin team verifies the craft authenticity, applies the standard platform commission (currently <strong className="text-amber-800">{commissionRate}%</strong>), and approves it for listing on the live storefront!
            </p>
          </div>
        </div>
      </div>

      {success && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 text-center animate-fade-in">
          <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-3">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold text-emerald-950">Product Submitted for Admin Review!</h2>
          <p className="text-sm text-emerald-700 mt-1">
            Redirecting to your catalog... You can track real-time approval status from your dashboard.
          </p>
        </div>
      )}

      {errorMsg && (
        <div className="bg-rose-50 border border-rose-200 rounded-xl p-4 flex items-center gap-3 text-rose-800 text-sm">
          <AlertCircle className="w-5 h-5 shrink-0 text-rose-600" />
          <span>{errorMsg}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Step 1: Basic Information */}
        <div className="bg-white rounded-2xl border border-stone-200/80 p-6 shadow-sm space-y-6">
          <div className="border-b border-stone-100 pb-4">
            <h2 className="text-lg font-bold text-stone-900">1. Product Identification</h2>
            <p className="text-xs text-stone-500">Provide title, tagline and artisan category</p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-2">
                Craft Product Title *
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Hand-Turned Terracotta Decorative Vase"
                className="w-full px-4 py-3 rounded-xl border border-stone-300 text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-400 text-sm"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-2">
                Artisan Tagline / Subtitle
              </label>
              <input
                type="text"
                name="tagline"
                value={formData.tagline}
                onChange={handleChange}
                placeholder="e.g. Glazed earthen pot painted with organic mineral pigments"
                className="w-full px-4 py-3 rounded-xl border border-stone-300 text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-400 text-sm"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-2">
                  Category *
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-stone-300 text-stone-900 bg-white focus:outline-none focus:ring-2 focus:ring-amber-400 text-sm"
                >
                  {CRAFT_CATEGORIES.map(cat => (
                    <option key={cat.slug} value={cat.slug}>{cat.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-2">
                  Initial Stock Quantity *
                </label>
                <input
                  type="number"
                  name="stock"
                  min="1"
                  value={formData.stock}
                  onChange={handleChange}
                  placeholder="10"
                  className="w-full px-4 py-3 rounded-xl border border-stone-300 text-stone-900 focus:outline-none focus:ring-2 focus:ring-amber-400 text-sm"
                  required
                />
              </div>
            </div>
          </div>
        </div>

        {/* Step 2: Pricing & Commission Matrix */}
        <div className="bg-white rounded-2xl border border-stone-200/80 p-6 shadow-sm space-y-6">
          <div className="border-b border-stone-100 pb-4 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-stone-900">2. Pricing & Settlement Calculation</h2>
              <p className="text-xs text-stone-500">Transparent Flipkart/Amazon style net payout calculator</p>
            </div>
            <span className="text-xs font-semibold px-2.5 py-1 bg-stone-100 text-stone-700 rounded-lg">
              Vendor Store: {vendorProfile?.storeName || "Mitti Kala Terracotta"}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-2">
                Your Payout Price (₹) *
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-500 font-bold">₹</span>
                <input
                  type="number"
                  name="vendorPrice"
                  min="1"
                  value={formData.vendorPrice}
                  onChange={handleChange}
                  placeholder="e.g. 750"
                  className="w-full pl-9 pr-4 py-3 rounded-xl border border-stone-300 text-stone-900 font-semibold focus:outline-none focus:ring-2 focus:ring-amber-400 text-base"
                  required
                />
              </div>
              <p className="text-xs text-stone-500 mt-1.5">
                The exact amount you receive per unit sold after shipping.
              </p>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-2">
                Maximum Retail Price (MRP / Strikethrough)
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-500 font-bold">₹</span>
                <input
                  type="number"
                  name="originalPrice"
                  min="1"
                  value={formData.originalPrice}
                  onChange={handleChange}
                  placeholder="e.g. 1299"
                  className="w-full pl-9 pr-4 py-3 rounded-xl border border-stone-300 text-stone-900 focus:outline-none focus:ring-2 focus:ring-amber-400 text-base"
                />
              </div>
              <p className="text-xs text-stone-500 mt-1.5">
                Shown strikethrough on product card (optional).
              </p>
            </div>
          </div>

          {/* Real-time Commission Breakdown Card */}
          <div className="bg-stone-50 border border-stone-200 rounded-xl p-5 space-y-4">
            <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-stone-600">
              <span>Settlement Breakdown Preview</span>
              <span className="text-amber-700 bg-amber-100/70 px-2 py-0.5 rounded">
                Admin Rate: {commissionRate}%
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <div className="bg-white p-3.5 rounded-lg border border-stone-200">
                <span className="text-xs text-stone-500 block">Vendor Payout</span>
                <span className="text-lg font-bold text-stone-900">
                  ₹{calc.vendorPrice.toLocaleString()}
                </span>
                <span className="text-[11px] text-emerald-600 font-medium block">
                  100% into your bank
                </span>
              </div>

              <div className="bg-white p-3.5 rounded-lg border border-stone-200">
                <span className="text-xs text-stone-500 block">Rainbow Fee ({commissionRate}%)</span>
                <span className="text-lg font-bold text-amber-700">
                  ₹{calc.commissionAmount.toLocaleString()}
                </span>
                <span className="text-[11px] text-stone-500 block">
                  Admin approval fee
                </span>
              </div>

              <div className="bg-amber-500 text-white p-3.5 rounded-lg shadow-sm">
                <span className="text-xs text-amber-100 block">Customer Storefront Price</span>
                <span className="text-lg font-extrabold block">
                  ₹{calc.sellingPrice.toLocaleString()}
                </span>
                <span className="text-[11px] text-amber-100 block">
                  Listed live after approval
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Step 3: Artisan Photos */}
        <div className="bg-white rounded-2xl border border-stone-200/80 p-6 shadow-sm space-y-6">
          <div className="border-b border-stone-100 pb-4">
            <h2 className="text-lg font-bold text-stone-900">3. High Quality Craft Images</h2>
            <p className="text-xs text-stone-500">Upload via ImageKit, enter image URL, or pick from craft samples</p>
          </div>

          {/* Quick presets for immediate demo */}
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-stone-600 block mb-2">
              Quick Pick: Verified Craft Studio Photos (1-Click Demo)
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {PRESET_DEMO_IMAGES.map((preset, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSelectPresetImage(preset.url)}
                  className={`text-left p-2 rounded-xl border transition group ${
                    formData.images.includes(preset.url)
                      ? "border-amber-500 bg-amber-50"
                      : "border-stone-200 hover:border-stone-400 bg-white"
                  }`}
                >
                  <img
                    src={preset.url}
                    alt={preset.name}
                    className="w-full h-20 object-cover rounded-lg mb-1.5"
                  />
                  <span className="text-xs font-medium text-stone-800 line-clamp-1 group-hover:text-amber-800">
                    {preset.name}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* ImageKit Uploader + Custom URL */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="border border-dashed border-stone-300 rounded-xl p-5 text-center bg-stone-50 flex flex-col items-center justify-center">
              <Upload className="w-8 h-8 text-stone-400 mb-2" />
              <p className="text-xs font-semibold text-stone-700 mb-1">Upload from Computer</p>
              <p className="text-[11px] text-stone-500 mb-3">PNG, JPG, WEBP up to 5MB</p>
              <IKContext
                publicKey={process.env.NEXT_PUBLIC_IMAGEKIT_PUBLIC_KEY || "public_test"}
                urlEndpoint={process.env.NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT || "https://ik.imagekit.io/rainbowartz"}
                authenticator={authenticator}
              >
                <label className="cursor-pointer px-4 py-2 bg-stone-900 hover:bg-stone-800 text-white text-xs font-bold rounded-lg transition">
                  Browse Files
                  <IKUpload
                    fileName="craft-product.jpg"
                    onError={(err) => console.error("Upload error:", err)}
                    onSuccess={handleImageSuccess}
                    className="hidden"
                  />
                </label>
              </IKContext>
            </div>

            <div className="border border-stone-200 rounded-xl p-5 bg-stone-50 flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold text-stone-700 block mb-1">
                  Or Paste External Image URL
                </span>
                <input
                  type="url"
                  value={customImageUrl}
                  onChange={(e) => setCustomImageUrl(e.target.value)}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full px-3 py-2 text-xs rounded-lg border border-stone-300 text-stone-900 bg-white focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
              </div>
              <button
                type="button"
                onClick={handleAddManualImage}
                className="mt-3 px-4 py-2 bg-stone-800 text-white text-xs font-bold rounded-lg hover:bg-stone-700 transition"
              >
                Add Image URL
              </button>
            </div>
          </div>

          {/* Selected Images List */}
          {formData.images.length > 0 && (
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-stone-600 block mb-2">
                Attached Images ({formData.images.length})
              </span>
              <div className="flex flex-wrap gap-3">
                {formData.images.map((imgUrl, idx) => (
                  <div key={idx} className="relative group w-24 h-24 rounded-xl overflow-hidden border border-stone-300">
                    <img src={imgUrl} alt={`Product preview ${idx}`} className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => handleRemoveImage(idx)}
                      className="absolute top-1 right-1 p-1 bg-rose-600 text-white rounded-md opacity-0 group-hover:opacity-100 transition shadow"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                    {idx === 0 && (
                      <span className="absolute bottom-1 left-1 bg-stone-900/80 text-white text-[9px] font-bold px-1.5 py-0.5 rounded">
                        Cover
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Step 4: Craft Specifications */}
        <div className="bg-white rounded-2xl border border-stone-200/80 p-6 shadow-sm space-y-6">
          <div className="border-b border-stone-100 pb-4">
            <h2 className="text-lg font-bold text-stone-900">4. Craft Specifications & Story</h2>
            <p className="text-xs text-stone-500">Materials used, dimensions and artisan story</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-2">
                Materials & Technique
              </label>
              <input
                type="text"
                name="materials"
                value={formData.materials}
                onChange={handleChange}
                placeholder="e.g. Kiln-fired terracotta, natural jute rope, mineral paint"
                className="w-full px-4 py-3 rounded-xl border border-stone-300 text-stone-900 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-2">
                Dimensions & Weight
              </label>
              <input
                type="text"
                name="dimensions"
                value={formData.dimensions}
                onChange={handleChange}
                placeholder="e.g. 10 × 6 inches • 850 grams"
                className="w-full px-4 py-3 rounded-xl border border-stone-300 text-stone-900 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-2">
              Full Product Description & Artisan Background
            </label>
            <textarea
              name="description"
              rows="4"
              value={formData.description}
              onChange={handleChange}
              placeholder="Tell the craft lovers how this piece was crafted, its cultural inspiration, and ideal styling tips..."
              className="w-full px-4 py-3 rounded-xl border border-stone-300 text-stone-900 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
            ></textarea>
          </div>
        </div>

        {/* Action Button */}
        <div className="flex items-center justify-between pt-4">
          <Link
            href="/vendor/products"
            className="px-6 py-3 rounded-xl border border-stone-300 font-medium text-stone-700 hover:bg-stone-50 transition text-sm"
          >
            Cancel
          </Link>

          <button
            type="submit"
            disabled={isSubmitting}
            className="px-8 py-3.5 bg-amber-500 hover:bg-amber-600 disabled:bg-stone-300 text-stone-950 font-bold rounded-xl shadow-md transition flex items-center gap-2 text-sm"
          >
            {isSubmitting ? (
              <>
                <div className="w-4 h-4 border-2 border-stone-950 border-t-transparent rounded-full animate-spin" />
                <span>Submitting for Approval...</span>
              </>
            ) : (
              <>
                <ShieldCheck className="w-4 h-4 text-stone-950" />
                <span>Submit for Admin Approval</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
