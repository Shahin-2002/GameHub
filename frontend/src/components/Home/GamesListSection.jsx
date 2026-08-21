"use client";

import Link from "next/link";
import { TrendingUp, Clock, Star, Gamepad2, ArrowLeft } from "lucide-react";
import GameCard from "./GameCard";

export default function GamesListSection({
  activeTab,
  setActiveTab,
  filteredGames,
  onResetFilters,
  isLoading = false,
}) {
  return (
    <div className="mb-24">
      {/* تب‌ها و فیلتر بازی‌ها */}
      <div className="mb-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-800 pb-3">
          <div className="flex items-center gap-2 sm:gap-4">
            <button
              onClick={() => setActiveTab("popular")}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-sm transition-all duration-300 cursor-pointer ${
                activeTab === "popular"
                  ? "bg-green-500/10 text-green-400 border border-green-500/30 shadow-[0_0_15px_rgba(74,222,128,0.2)]"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              <TrendingUp className="w-4 h-4" />
              پربازدیدترین‌ها
            </button>

            <button
              onClick={() => setActiveTab("latest")}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-sm transition-all duration-300 cursor-pointer ${
                activeTab === "latest"
                  ? "bg-green-500/10 text-green-400 border border-green-500/30 shadow-[0_0_15px_rgba(74,222,128,0.2)]"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              <Clock className="w-4 h-4" />
              جدیدترین‌ها
            </button>

            <button
              onClick={() => setActiveTab("top_rated")}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-sm transition-all duration-300 cursor-pointer ${
                activeTab === "top_rated"
                  ? "bg-green-500/10 text-green-400 border border-green-500/30 shadow-[0_0_15px_rgba(74,222,128,0.2)]"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              <Star className="w-4 h-4" />
              برترین نمرات
            </button>
          </div>

          <div className="text-xs text-gray-400">
            نمایش <span className="text-green-400 font-bold">{isLoading ? "..." : filteredGames.length}</span> بازی
          </div>
        </div>
      </div>

      {/* اسکلتون لودینگ یا لیست کارت‌های بازی */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className="bg-gray-900/40 border border-gray-800 rounded-2xl p-4 flex gap-4 animate-pulse"
            >
              <div className="w-24 h-24 rounded-xl bg-gray-800 shrink-0"></div>
              <div className="flex-1 space-y-2.5 py-1">
                <div className="h-3 bg-gray-800 rounded w-1/4"></div>
                <div className="h-4 bg-gray-800 rounded w-3/4"></div>
                <div className="h-3 bg-gray-800 rounded w-1/2"></div>
              </div>
            </div>
          ))}
        </div>
      ) : filteredGames.length === 0 ? (
        <div className="text-center py-16 bg-gray-900/30 rounded-2xl border border-gray-800">
          <Gamepad2 className="w-12 h-12 text-gray-600 mx-auto mb-4" />
          <h3 className="text-lg font-bold text-gray-300 mb-1">بازی با این مشخصات پیدا نشد!</h3>
          <p className="text-sm text-gray-500 mb-4">می‌توانید عبارت جستجو یا دسته‌بندی را تغییر دهید.</p>
          <button
            onClick={onResetFilters}
            className="text-xs text-green-400 bg-green-500/10 px-4 py-2 rounded-xl border border-green-500/20 hover:bg-green-500/20 cursor-pointer"
          >
            پاک کردن فیلترها
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGames.map((game) => (
            <GameCard key={game._id || game.slug || game.id} game={game} />
          ))}
        </div>
      )}

      {/* دکمه رفتن به صفحه همه بازی‌ها */}
      <div className="text-center mt-14">
        <Link
          href="/games"
          className="inline-flex items-center gap-2 bg-gradient-to-r from-green-500/20 to-emerald-500/20 hover:from-green-500 hover:to-emerald-500 text-green-400 hover:text-black border border-green-500/40 px-8 py-3.5 rounded-2xl font-black text-sm transition-all duration-300 shadow-[0_0_25px_rgba(74,222,128,0.15)] hover:shadow-[0_0_30px_rgba(74,222,128,0.4)] group"
        >
          <span>مشاهده و جستجو در لیست کامل بازی‌ها</span>
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        </Link>
      </div>
    </div>
  );
}
