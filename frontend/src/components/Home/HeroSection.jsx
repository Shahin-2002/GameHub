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
      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-blue-500/10 via-emerald-500/10 to-rose-500/10 border border-blue-500/20 dark:border-emerald-500/25 mb-6 shadow-[0_0_25px_rgba(59,130,246,0.15)] backdrop-blur-md">
        <Sparkles className="w-4 h-4 text-blue-500 dark:text-emerald-400 animate-pulse" />
        <span className="text-blue-600 dark:text-emerald-300 font-bold text-xs md:text-sm tracking-wider">
          مرجع تخصصی نقد و امتیازدهی بازی‌ها در ایران
        </span>
      </div>

      {/* عنوان اصلی */}
      <h1 className="text-4xl sm:text-6xl md:text-7xl font-black mb-6 bg-gradient-to-r from-white via-slate-100 to-slate-300 bg-clip-text text-transparent leading-tight tracking-tight drop-shadow-sm">
        دنیای بازی‌ها را با{" "}
        <span className="bg-gradient-to-l from-green-400 via-emerald-300 to-teal-300 bg-clip-text text-transparent drop-shadow-[0_0_35px_rgba(74,222,128,0.4)]">
          گیم‌هاب
        </span>{" "}
        بشناسید
      </h1>

      <p className="text-slate-300/80 text-base sm:text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed font-medium">
        بررسی‌های بی‌طرفانه، مقایسه امتیاز منتقدین و گیمرها، و دسترسی به کامل‌ترین دیتابیس بازی‌های ویدیویی
      </p>

      {/* نوار جستجو */}
      <div className="max-w-2xl mx-auto relative mb-6">
        <div className="relative flex items-center group">
          <Search className="w-5 h-5 text-slate-400 group-focus-within:text-blue-500 dark:group-focus-within:text-green-400 absolute right-4 pointer-events-none transition-colors" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="نام بازی یا سبک مورد نظرت رو جستجو کن..."
            className="w-full bg-slate-900/80 backdrop-blur-xl text-white pr-12 pl-28 py-4 rounded-2xl border border-slate-700/80 focus:outline-none focus:border-blue-500 dark:focus:border-green-500 focus:ring-4 focus:ring-blue-500/20 dark:focus:ring-green-500/20 focus:shadow-[0_0_35px_rgba(59,130,246,0.25)] placeholder-slate-400/70 transition-all duration-300 shadow-xl"
          />
          <div className="absolute left-2.5">
            <button
              type="button"
              className="bg-gradient-to-r from-blue-600 via-teal-500 to-green-500 hover:from-blue-500 hover:via-teal-400 hover:to-green-400 text-white font-black px-5 py-2.5 rounded-xl transition-all duration-300 shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:shadow-[0_0_25px_rgba(59,130,246,0.5)] text-sm cursor-pointer active:scale-95"
            >
              جستجو
            </button>
          </div>
        </div>
      </div>

      {/* دسته‌بندی‌های سریع */}
      <div className="flex flex-wrap items-center justify-center gap-2 max-w-3xl mx-auto">
        <span className="text-xs text-slate-400 flex items-center gap-1 ml-1 font-medium">
          <Filter className="w-3.5 h-3.5 text-green-400" /> دسته‌ها:
        </span>
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`text-xs px-3.5 py-1.5 rounded-xl font-medium transition-all duration-200 cursor-pointer backdrop-blur-sm ${
              selectedCategory === cat
                ? "bg-green-500 text-black font-black shadow-[0_0_20px_rgba(34,197,94,0.5)] scale-105"
                : "bg-slate-900/70 text-slate-300 hover:text-white hover:bg-slate-800/90 border border-slate-700/70 hover:border-slate-600"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  );
}
