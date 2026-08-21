'use client';

import { Bookmark, Trash2 } from 'lucide-react';
import Link from 'next/link';

export default function BookmarksTab({
  dashboardData,
  stats,
  handleRemoveBookmark,
}) {
  return (
    <div className="bg-gray-900/40 backdrop-blur-xl border border-gray-800 rounded-2xl sm:rounded-3xl p-4 sm:p-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-4 mb-6 pb-4 border-b border-gray-800">
        <div className="flex items-center gap-2.5 sm:gap-3">
          <Bookmark className="w-5 h-5 sm:w-6 sm:h-6 text-pink-400 shrink-0" />
          <h2 className="text-base sm:text-xl font-black text-white">
            بازی‌های نشان‌شده و مورد علاقه
          </h2>
        </div>
        <span className="text-xs text-gray-400 font-mono font-bold">
          {stats.totalBookmarks} بازی ذخیره شده
        </span>
      </div>

      {(dashboardData?.bookmarks || []).length === 0 ? (
        <div className="text-center py-12 sm:py-16 text-gray-500 text-xs flex flex-col items-center gap-3">
          <Bookmark className="w-10 h-10 sm:w-12 sm:h-12 text-gray-700" />
          <span className="text-sm">هیچ بازی‌ای در لیست نشان‌شده‌های شما نیست.</span>
          <p className="text-gray-600 max-w-sm">
            در صفحه بررسی هر بازی با کلیک روی دکمه بوکمارک می‌توانید بازی را برای دسترسی سریع ذخیره کنید.
          </p>
          <Link
            href="/games"
            className="mt-2 px-5 py-2.5 bg-green-500 text-black font-black rounded-xl text-xs hover:bg-green-400 transition-all shadow-[0_0_20px_rgba(74,222,128,0.2)]"
          >
            مشاهده کاتالوگ بازی‌ها
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
          {dashboardData.bookmarks.map((game) => (
            <div
              key={game._id}
              className="p-3 sm:p-4 bg-gray-950/90 border border-gray-800/90 rounded-2xl flex items-center justify-between gap-3 hover:border-green-500/40 transition-all group"
            >
              <div className="flex items-center gap-3 overflow-hidden">
                <div className="w-14 h-18 sm:w-16 sm:h-20 rounded-xl overflow-hidden bg-gray-900 border border-gray-800 shrink-0">
                  <img
                    src={
                      game.image?.startsWith('http')
                        ? game.image
                        : `http://localhost:5000/games/covers/${game.image || 'default-game.jpg'}`
                    }
                    alt={game.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                </div>

                <div className="flex flex-col gap-1 overflow-hidden">
                  <Link
                    href={`/games/${game.slug || game._id}`}
                    className="font-bold text-xs sm:text-sm text-white truncate hover:text-green-400 transition-colors"
                  >
                    {game.title}
                  </Link>
                  <span className="text-[11px] sm:text-xs text-gray-400 truncate">
                    {game.category?.title || (game.genres && game.genres.join('، ')) || 'بازی'}
                  </span>
                  <div className="flex items-center gap-2 text-[11px] sm:text-xs pt-0.5">
                    <span className="text-green-400 font-bold font-mono">
                      ★ {game.siteScore || game.ratingAverage || '8.5'}
                    </span>
                    <span className="text-gray-600">•</span>
                    <span className="text-gray-400 text-[10px] sm:text-[11px] truncate">
                      {game.platforms ? game.platforms.slice(0, 2).join(', ') : 'PC'}
                    </span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => handleRemoveBookmark(game._id)}
                className="p-2 text-gray-500 hover:text-red-400 rounded-xl hover:bg-red-500/10 transition-colors cursor-pointer shrink-0"
                title="حذف از نشان‌شده‌ها"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
