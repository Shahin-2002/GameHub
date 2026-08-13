"use client";

import { Sparkles, Search, Filter } from "lucide-react";
import { CATEGORIES } from "./homeData";

export default function HeroSection({
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
}) {
  return (
    <div className="text-center mb-16">
      {/* نشان تایتل */}
      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-green-500/10 border border-green-500/20 mb-6 shadow-[0_0_20px_rgba(74,222,128,0.15)]">
        <Sparkles className="w-4 h-4 text-green-400 animate-pulse" />
        <span className="text-green-400 font-bold text-xs md:text-sm tracking-wider">
          مرجع تخصصی نقد و امتیازدهی بازی‌ها در ایران
        </span>
      </div>

      {/* عنوان اصلی */}
      <h1 className="text-4xl sm:text-6xl md:text-7xl font-black mb-6 bg-gradient-to-r from-white via-green-100 to-gray-300 bg-clip-text text-transparent leading-tight tracking-tight">
        دنیای بازی‌ها را با{" "}
        <span className="bg-gradient-to-l from-green-400 to-emerald-400 bg-clip-text text-transparent">
          گیم‌هاب
        </span>{" "}
        بشناسید
      </h1>

      <p className="text-gray-400 text-base sm:text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
        بررسی‌های بی‌طرفانه، مقایسه امتیاز منتقدین و گیمرها، و دسترسی به کامل‌ترین دیتابیس بازی‌های ویدیویی
      </p>

      {/* نوار جستجو */}
      <div className="max-w-2xl mx-auto relative mb-6">
        <div className="relative flex items-center">
          <Search className="w-5 h-5 text-gray-400 absolute right-4 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="نام بازی یا سبک مورد نظرت رو جستجو کن..."
            className="w-full bg-gray-900/70 backdrop-blur-md text-white pr-12 pl-28 py-4 rounded-2xl border border-gray-800 focus:outline-none focus:border-green-500/60 focus:ring-2 focus:ring-green-500/20 focus:shadow-[0_0_30px_rgba(74,222,128,0.25)] placeholder-gray-500 transition-all duration-300"
          />
          <div className="absolute left-2.5">
            <button
              type="button"
              className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-400 hover:to-emerald-400 text-black px-5 py-2.5 rounded-xl font-bold transition-all duration-300 shadow-[0_0_20px_rgba(74,222,128,0.3)] text-sm cursor-pointer"
            >
              جستجو
            </button>
          </div>
        </div>
      </div>

      {/* دسته‌بندی‌های سریع */}
      <div className="flex flex-wrap items-center justify-center gap-2 max-w-3xl mx-auto">
        <span className="text-xs text-gray-500 flex items-center gap-1 ml-1">
          <Filter className="w-3.5 h-3.5" /> دسته‌ها:
        </span>
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`text-xs px-3.5 py-1.5 rounded-xl font-medium transition-all duration-200 cursor-pointer ${
              selectedCategory === cat
                ? "bg-green-500 text-black font-bold shadow-[0_0_15px_rgba(74,222,128,0.4)]"
                : "bg-gray-900/60 text-gray-400 hover:text-white hover:bg-gray-800 border border-gray-800/80"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  );
}
