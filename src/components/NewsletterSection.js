"use client";

import { useState } from "react";
import { Send, Check } from "lucide-react";

export default function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setIsSubscribed(true);
      setTimeout(() => {
        setIsSubscribed(false);
        setEmail("");
      }, 3500);
    }
  };

  return (
    <section className="py-6 sm:py-10 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Golden-Yellow Banner Card */}
        <div className="bg-[#F6C41E] rounded-3xl p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 shadow-sm">
          
          {/* Left Text */}
          <div className="space-y-1.5 max-w-xl">
            <div className="flex items-center gap-2">
              <span className="text-xl">✈️</span>
              <h3 className="text-xl sm:text-2xl font-bold text-[#1E1B18] tracking-tight">
                Join the Rainbow Family
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-stone-900 font-medium leading-relaxed">
              Get updates on new collections, festive offers and handmade inspiration.
            </p>
          </div>

          {/* Right Input & Subscribe Button */}
          <div className="w-full lg:max-w-md shrink-0">
            {isSubscribed ? (
              <div className="bg-white rounded-2xl py-3 px-5 text-xs sm:text-sm font-bold text-emerald-800 flex items-center gap-2 shadow-xs">
                <Check className="w-4 h-4 text-emerald-600 stroke-[3]" />
                <span>Thank you! Welcome to the Rainbow Family!</span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-center gap-2.5">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="w-full bg-white text-stone-900 placeholder:text-stone-400 text-xs sm:text-sm px-5 py-3 rounded-xl sm:rounded-2xl border-none focus:outline-none focus:ring-2 focus:ring-stone-900 shadow-xs"
                />
                <button
                  type="submit"
                  className="w-full sm:w-auto px-7 py-3 rounded-xl sm:rounded-2xl bg-[#1E293B] hover:bg-stone-950 text-white font-bold text-xs sm:text-sm transition-all shadow-md active:scale-95 cursor-pointer shrink-0"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
