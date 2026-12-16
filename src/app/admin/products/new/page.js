"use client";

import { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { 
  ArrowLeft, 
  Sparkles, 
  Save, 
  CheckCircle2, 
  Image as ImageIcon,
  Trash2,
  X
} from "lucide-react";
import { IKContext, IKUpload } from "imagekitio-react";
import { collection, addDoc, getDocs, getDoc, doc, updateDoc, serverTimestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";

const authenticator = async () => {
  try {
    const response = await fetch("/api/imagekit/auth");
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Request failed with status ${response.status}: ${errorText}`);
    }
    const data = await response.json();
    const { signature, expire, token } = data;
    return { signature, expire, token };
  } catch (error) {
    throw new Error(`Authentication request failed: ${error.message}`);
  }
};

const DEFAULT_CATEGORIES = [
  // Main Craft Categories
  { id: "cat-decor", name: "Handmade Decor", slug: "handmade-decor", type: "main" },
  { id: "cat-wallart", name: "Wall Art", slug: "wall-art", type: "main" },
  { id: "cat-living", name: "Home & Living", slug: "home-living", type: "main" },
  { id: "cat-festive", name: "Festive Collection", slug: "festive-collection", type: "main" },
  { id: "cat-pottery", name: "Pottery & Planters", slug: "pottery-planters", type: "main" },
  { id: "cat-gifts", name: "Custom Gifts", slug: "custom-gifts", type: "main" },

  // Subcategories
  { id: "sub-macrame", name: "Macrame Wall Decor", slug: "macrame-wall-decor", type: "sub", parentCategory: "handmade-decor" },
  { id: "sub-terracotta", name: "Terracotta Planters", slug: "terracotta-planters", type: "sub", parentCategory: "pottery-planters" },
  { id: "sub-resin", name: "Resin Art Clocks", slug: "resin-art-clocks", type: "sub", parentCategory: "wall-art" },
  { id: "sub-frames", name: "Wooden Photo Frames", slug: "wooden-photo-frames", type: "sub", parentCategory: "custom-gifts" },
  { id: "sub-diyas", name: "Artisan Diyas & Candle Sets", slug: "artisan-diyas-candles", type: "sub", parentCategory: "festive-collection" },
  { id: "sub-dreamcatcher", name: "Boho Dreamcatchers", slug: "boho-dreamcatchers", type: "sub", parentCategory: "handmade-decor" },

  // Occasions
  { id: "occ-festive", name: "Festive & Diwali Decor", slug: "festive", type: "occasion" },
  { id: "occ-housewarming", name: "Housewarming & Griha Pravesh", slug: "housewarming", type: "occasion" },
  { id: "occ-gifting", name: "Personalized Gifting", slug: "gifting", type: "occasion" },
  { id: "occ-living", name: "Everyday Living Nooks", slug: "everyday", type: "occasion" },
  { id: "occ-pooja", name: "Pooja & Spiritual Decor", slug: "pooja", type: "occasion" },
  { id: "occ-anniv", name: "Anniversary & Keepsakes", slug: "anniversary", type: "occasion" },

  // Collections
  { id: "col-diwali", name: "Diwali Specials", slug: "festive-collection", type: "collection" },
  { id: "col-boho", name: "Boho Living", slug: "boho-living", type: "collection" },
  { id: "col-terracotta", name: "Artisan Terracotta", slug: "artisan-terracotta", type: "collection" },
  { id: "col-keepsakes", name: "Handmade Keepsakes", slug: "handmade-keepsakes", type: "collection" },
];

function AddProductForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const editId = searchParams.get("id");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState(false);
  const [permissionWarning, setPermissionWarning] = useState(false);
  const [dynamicCategories, setDynamicCategories] = useState(DEFAULT_CATEGORIES);

  useEffect(() => {
    async function fetchData() {
      try {
        // Fetch Categories from Firestore
        const querySnapshot = await getDocs(collection(db, "categories"));
        const cats = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        if (cats.length > 0) {
          setDynamicCategories(cats);
        } else {
          setDynamicCategories(DEFAULT_CATEGORIES);
        }

        // If editing, fetch Product
        if (editId) {
          const docRef = doc(db, "products", editId);
          const docSnap = await getDoc(docRef);
          if (docSnap.exists()) {
            const data = docSnap.data();
            setFormData({
              name: data.name || "",
              slug: data.slug || "",
              tagline: data.tagline || "",
              category: data.category || "",
              categoryName: data.categoryName || "",
              subcategory: data.subcategory || "",
              subcategoryName: data.subcategoryName || "",
              occasions: data.occasions || [],
              collections: data.collections || [],
              price: data.price ? data.price.toString() : "",
              originalPrice: data.originalPrice ? data.originalPrice.toString() : "",
              stock: data.stock !== undefined ? data.stock.toString() : "",
              images: data.images || [],
              dimensions: data.dimensions || data.length || "",
              materials: data.materials || "",
              description: data.description || "",
              isBestseller: !!data.isBestseller,
              isNewArrival: !!data.isNewArrival,
              isSale: !!data.isSale
            });
          }
        }
      } catch (error) {
        console.warn("Categories fetch note:", error);
        if (error?.code === "permission-denied" || error?.message?.includes("permissions")) {
          setPermissionWarning(true);
        }
        setDynamicCategories(DEFAULT_CATEGORIES);
      }
    }
    fetchData();
  }, [editId]);

  // Form State initialized completely for Art & Craft creations
  const [formData, setFormData] = useState({
    name: "",
    slug: "",
    tagline: "",
    category: "",
    categoryName: "",
    subcategory: "",
    subcategoryName: "",
    occasions: [],
    collections: [],
    price: "",
    originalPrice: "",
    stock: "",
    images: [],
    dimensions: "",
    materials: "",
    description: "",
    isBestseller: false,
    isNewArrival: false,
    isSale: false
  });

  const handleNameChange = (e) => {
    const name = e.target.value;
    const slug = name
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
    setFormData((prev) => ({ ...prev, name, slug }));
  };

  const toggleSelection = (field, slug) => {
    setFormData(prev => {
      const currentList = prev[field] || [];
      if (currentList.includes(slug)) {
        return { ...prev, [field]: currentList.filter(item => item !== slug) };
      } else {
        return { ...prev, [field]: [...currentList, slug] };
      }
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const payload = {
        ...formData,
        price: Number(formData.price),
        originalPrice: formData.originalPrice ? Number(formData.originalPrice) : null,
        stock: Number(formData.stock),
      };

      if (editId) {
        // Update existing product
        const docRef = doc(db, "products", editId);
        await updateDoc(docRef, {
          ...payload,
          updatedAt: serverTimestamp()
        });
      } else {
        // Add new product
        await addDoc(collection(db, "products"), {
          ...payload,
          createdAt: serverTimestamp()
        });
      }
      
      setSuccessMessage(true);
      setTimeout(() => {
        router.push("/admin/products");
      }, 1500);
    } catch (error) {
      console.error("Error saving product: ", error);
      if (error?.code === "permission-denied" || error?.message?.includes("permissions")) {
        alert("Firebase Security Rules Warning:\n\n'Missing or insufficient permissions.'\n\nFirebase Console > Firestore Database > Rules me jakar rules update karein taaki admin products add/edit kar sake.");
      } else {
        alert("Failed to save product: " + (error?.message || "Please try again."));
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-12">
      {/* Top Navigation */}
      <div className="flex items-center justify-between">
        <Link
          href="/admin/products"
          className="inline-flex items-center gap-2 text-xs font-semibold text-stone-600 hover:text-stone-900 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Product Catalog</span>
        </Link>

        {successMessage && (
          <div className="px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center gap-1.5 animate-in fade-in">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Product saved successfully! Redirecting...</span>
          </div>
        )}
      </div>

      {permissionWarning && (
        <div className="p-4 bg-amber-50 border border-amber-300 rounded-2xl text-amber-900 text-xs flex items-start gap-3 shadow-xs">
          <div className="space-y-1">
            <span className="font-bold block">Firestore Database Rules Notice:</span>
            <p className="text-[11px] leading-relaxed text-amber-800">
              Firebase Console me Firestore database security rules read/write ko block kar rahi hain (&quot;Missing or insufficient permissions&quot;). Dropdowns ke liye default categories load ho gaye hain. Naye products Firestore me save karne ke liye Firebase Console &gt; Firestore Database &gt; Rules ko update karein.
            </p>
          </div>
        </div>
      )}

      {/* Main Form Container - Simple Elegant White Theme */}
      <div className="bg-white rounded-3xl border border-stone-200 shadow-xs overflow-hidden p-6 sm:p-8">
        <div className="flex items-center gap-3.5 pb-6 border-b border-stone-100 mb-6">
          <div className="w-11 h-11 rounded-2xl bg-amber-100 border border-amber-300 flex items-center justify-center text-amber-900 shadow-2xs">
            <Sparkles className="w-5 h-5 text-[#D97706]" />
          </div>
          <div>
            <h1 className="font-serif text-2xl font-bold text-stone-900">{editId ? "Edit Craft Creation" : "Add New Craft Creation"}</h1>
            <p className="text-xs text-stone-500">Fill in the handcrafted details to publish into Rainbow Art &amp; Craft catalog</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Section 1: Basic Details */}
          <div className="space-y-4">
            <h3 className="font-serif font-bold text-base text-stone-900 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#F6C41E]"></span> Basic Information
            </h3>

            <div>
              <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
                Product Title / Craft Name *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Handcrafted Macrame Wall Hanging with Wooden Beads"
                value={formData.name}
                onChange={handleNameChange}
                className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/40 focus:border-amber-500 placeholder:text-stone-400"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
                  URL Slug (Auto Generated)
                </label>
                <input
                  type="text"
                  placeholder="e.g. handcrafted-macrame-wall-hanging"
                  value={formData.slug}
                  onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-2.5 text-xs text-stone-700 font-mono placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-500/40"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
                  Short Tagline / Craft Hook
                </label>
                <input
                  type="text"
                  placeholder="e.g. 100% handmade with organic cotton cords & polished teakwood"
                  value={formData.tagline}
                  onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/40 placeholder:text-stone-400"
                />
              </div>
            </div>
          </div>

          {/* Section 2: Pricing & Inventory */}
          <div className="pt-4 border-t border-stone-100 space-y-4">
            <h3 className="font-serif font-bold text-base text-stone-900 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#F6C41E]"></span> Pricing &amp; Stock
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
                  Selling Price (₹) *
                </label>
                <input
                  type="number"
                  required
                  placeholder="e.g. 1499"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-2.5 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-amber-500/40 placeholder:text-stone-400"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
                  Original Price / MRP (₹)
                </label>
                <input
                  type="number"
                  placeholder="e.g. 2499 (Optional for discount)"
                  value={formData.originalPrice}
                  onChange={(e) => setFormData({ ...formData, originalPrice: e.target.value })}
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/40 placeholder:text-stone-400"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
                  Available Quantity (Stock) *
                </label>
                <input
                  type="number"
                  required
                  placeholder="e.g. 12"
                  value={formData.stock}
                  onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/40 placeholder:text-stone-400"
                />
              </div>
            </div>
          </div>

          {/* Section 3: Categories & Classifications */}
          <div className="pt-4 border-t border-stone-100 space-y-4">
            <h3 className="font-serif font-bold text-base text-stone-900 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#F6C41E]"></span> Craft Category &amp; Curation
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
                  Main Category *
                </label>
                <select
                  required
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value, categoryName: e.target.options[e.target.selectedIndex].text })}
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-2.5 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-amber-500/40 text-stone-800 cursor-pointer"
                >
                  <option value="" disabled>-- Select Main Category --</option>
                  {dynamicCategories.filter(cat => !cat.type || cat.type === "main").map(cat => (
                    <option key={cat.id} value={cat.slug}>{cat.name}</option>
                  ))}
                </select>
              </div>

              {/* Subcategory Select (Appears dynamically) */}
              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
                  Subcategory (Optional)
                </label>
                <select
                  value={formData.subcategory}
                  onChange={(e) => setFormData({ ...formData, subcategory: e.target.value, subcategoryName: e.target.options[e.target.selectedIndex].text })}
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-2.5 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-amber-500/40 text-stone-800 cursor-pointer"
                >
                  <option value="">-- None / Select Subcategory --</option>
                  {dynamicCategories.filter(cat => (cat.type === "sub" || cat.isSubcategory === true)).map(cat => (
                    <option key={cat.id} value={cat.slug}>{cat.name}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Occasions & Collections Multi-Select */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-4 pt-4 border-t border-stone-100">
              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-2.5">
                  Occasions &amp; Purpose
                </label>
                <div className="flex flex-wrap gap-2">
                  {dynamicCategories.filter(cat => cat.type === "occasion").map(cat => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => toggleSelection('occasions', cat.slug)}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all border cursor-pointer ${
                        formData.occasions.includes(cat.slug) 
                          ? 'bg-stone-900 text-amber-300 border-stone-900 shadow-xs' 
                          : 'bg-stone-50 text-stone-600 border-stone-200 hover:border-amber-400 hover:text-amber-900'
                      }`}
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-2.5">
                  Collections &amp; Series
                </label>
                <div className="flex flex-wrap gap-2">
                  {dynamicCategories.filter(cat => cat.type === "collection").map(cat => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => toggleSelection('collections', cat.slug)}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all border cursor-pointer ${
                        formData.collections.includes(cat.slug) 
                          ? 'bg-amber-100 text-amber-950 border-amber-400 font-bold shadow-xs' 
                          : 'bg-stone-50 text-stone-600 border-stone-200 hover:border-amber-400 hover:text-amber-900'
                      }`}
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Section 4: Product Images */}
          <div className="pt-4 border-t border-stone-100 space-y-4">
            <h3 className="font-serif font-bold text-base text-stone-900 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#F6C41E]"></span> Craft Photos &amp; Studio Showcase
            </h3>

            <div>
              <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-2.5">
                Upload High-Resolution Product Images
              </label>
              
              <IKContext 
                publicKey={process.env.NEXT_PUBLIC_IMAGEKIT_PUBLIC_KEY} 
                urlEndpoint={process.env.NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT} 
                authenticator={authenticator}
              >
                <div className="flex items-center justify-center w-full">
                  <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-stone-300 border-dashed rounded-2xl cursor-pointer bg-stone-50 hover:bg-stone-100/70 transition-colors">
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                      <ImageIcon className="w-8 h-8 text-amber-600 mb-2" />
                      <p className="text-xs text-stone-600"><span className="font-bold text-stone-900">Click to upload image</span> or drag and drop</p>
                      <p className="text-[10px] text-stone-400 mt-0.5">WEBP, PNG, JPG (Studio craft photos)</p>
                    </div>
                    <IKUpload
                      className="hidden"
                      fileName="rainbow-craft"
                      tags={["rainbow-product"]}
                      useUniqueFileName={true}
                      isPrivateFile={false}
                      onSuccess={(res) => {
                        setFormData((prev) => ({
                          ...prev,
                          images: [...prev.images, res.url]
                        }));
                      }}
                      onError={(err) => {
                        console.error("Image upload failed", err);
                        alert("Image upload failed. Check console for details.");
                      }}
                    />
                  </label>
                </div>
              </IKContext>

              {/* Uploaded Images Preview */}
              {formData.images.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-4">
                  {formData.images.map((img, idx) => (
                    <div key={idx} className="relative aspect-square rounded-2xl overflow-hidden border border-stone-200 group bg-stone-50 shadow-2xs">
                      <img src={img} alt={`Uploaded ${idx}`} className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() => {
                          setFormData(prev => ({
                            ...prev,
                            images: prev.images.filter((_, i) => i !== idx)
                          }));
                        }}
                        className="absolute top-2 right-2 bg-white/90 p-1.5 rounded-full text-rose-600 opacity-0 group-hover:opacity-100 transition-opacity shadow-sm hover:bg-rose-50 cursor-pointer"
                        title="Remove Image"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Section 5: Craft Specifications & Sizing */}
          <div className="pt-4 border-t border-stone-100 space-y-4">
            <h3 className="font-serif font-bold text-base text-stone-900 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#F6C41E]"></span> Dimensions, Materials &amp; Description
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
                  Dimensions / Size (e.g. Height × Width, Weight)
                </label>
                <input
                  type="text"
                  placeholder="e.g. 18 × 12 inches • Weight: 450 grams"
                  value={formData.dimensions}
                  onChange={(e) => setFormData({ ...formData, dimensions: e.target.value })}
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500/40 placeholder:text-stone-400"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
                  Craft Materials &amp; Artisan Technique
                </label>
                <input
                  type="text"
                  placeholder="e.g. Natural Terracotta Clay, Organic Cotton, Teakwood"
                  value={formData.materials}
                  onChange={(e) => setFormData({ ...formData, materials: e.target.value })}
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500/40 placeholder:text-stone-400"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
                Detailed Product Description &amp; Styling Guide
              </label>
              <textarea
                rows={4}
                placeholder="Describe the artisan handcrafted process, home styling ideas, and care instructions for this creation..."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full bg-stone-50 border border-stone-200 rounded-xl p-3.5 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500/40 placeholder:text-stone-400"
              />
            </div>
          </div>

          {/* Section 6: Visibility Badges */}
          <div className="pt-4 border-t border-stone-100 flex flex-wrap gap-6 items-center">
            <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-stone-800">
              <input
                type="checkbox"
                checked={formData.isBestseller}
                onChange={(e) => setFormData({ ...formData, isBestseller: e.target.checked })}
                className="w-4 h-4 rounded text-amber-600 focus:ring-amber-500"
              />
              <span>Mark as Bestseller ⭐</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-stone-800">
              <input
                type="checkbox"
                checked={formData.isNewArrival}
                onChange={(e) => setFormData({ ...formData, isNewArrival: e.target.checked })}
                className="w-4 h-4 rounded text-amber-600 focus:ring-amber-500"
              />
              <span>Mark as New Arrival 🚀</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-stone-800">
              <input
                type="checkbox"
                checked={formData.isSale}
                onChange={(e) => setFormData({ ...formData, isSale: e.target.checked })}
                className="w-4 h-4 rounded text-amber-600 focus:ring-amber-500"
              />
              <span>Include in Festive Offer 🔥</span>
            </label>
          </div>

          {/* Action Buttons */}
          <div className="pt-6 border-t border-stone-200 flex items-center justify-end gap-3">
            <Link
              href="/admin/products"
              className="px-5 py-2.5 rounded-xl border border-stone-300 text-stone-700 font-semibold text-xs hover:bg-stone-50 transition-all cursor-pointer"
            >
              Cancel
            </Link>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-2.5 rounded-xl bg-stone-900 hover:bg-black text-[#F6C41E] font-bold text-xs sm:text-sm shadow-sm hover:shadow-md transition-all flex items-center gap-2 border border-stone-800 disabled:opacity-60 cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>{isSubmitting ? (editId ? "Updating..." : "Publishing...") : (editId ? "Update Creation" : "Publish to Rainbow Catalog")}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function AddNewProductPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-stone-500">Loading form...</div>}>
      <AddProductForm />
    </Suspense>
  );
}
