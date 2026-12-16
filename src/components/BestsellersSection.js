"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import { BESTSELLER_FALLBACK_PRODUCTS } from "@/data/products";
import { collection, query, where, limit, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";

export default function BestsellersSection() {
  const [bestsellers, setBestsellers] = useState(BESTSELLER_FALLBACK_PRODUCTS);

  useEffect(() => {
    async function fetchBestsellers() {
      try {
        const q = query(
          collection(db, "products"),
          where("isBestseller", "==", true),
          limit(8)
        );
        const snapshot = await getDocs(q);
        if (!snapshot.empty) {
          const products = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
          // Filter to only handmade craft products so old clothing tests don't appear
          const handmadeProducts = products.filter(p => 
            p.category === "handmade-decor" || 
            p.category === "wall-art" || 
            p.category === "home-living" || 
            p.category === "gifts" || 
            p.category === "festive-collection" || 
            p.category === "custom-orders"
          );
          
          if (handmadeProducts.length >= 3) {
            setBestsellers(handmadeProducts);
          }
        }
      } catch (error) {
        // Fall back gracefully to curated static bestsellers
      }
    }
    
    fetchBestsellers();
  }, []);

  return (
    <section className="py-8 sm:py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <span className="text-xl">👑</span>
            <h2 className="text-xl sm:text-2xl font-bold text-stone-900 tracking-tight">
              Best Sellers
            </h2>
          </div>

          <Link
            href="/bestsellers"
            className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-stone-800 hover:text-amber-600 transition-colors group"
          >
            <span>View All</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* 5-Column Grid on Desktop, 2-Column on Mobile */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4 md:gap-5">
          {bestsellers.slice(0, 5).map((product) => (
            <div key={product.id}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
