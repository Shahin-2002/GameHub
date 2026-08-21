'use client';

import { Sparkles, Bookmark, Send, Trash2 } from 'lucide-react';
import Link from 'next/link';

export default function OverviewTab({
  dashboardData,
  stats,
  setActiveTab,
  handleRemoveBookmark,
  getStatusBadge,
}) {
  return (
    <div className="flex flex-col gap-6">
      {/* پیام خوش‌آمدگویی */}
      <div className="bg-gray-900/40 backdrop-blur-xl border border-gray-800 rounded-2xl sm:rounded-3xl p-5 sm:p-8">
        <div className="flex items-center gap-3 mb-3">
          <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 text-green-400 shrink-0" />
          <h2 className="text-base sm:text-xl font-black text-white">خوش آمدید به پنل گیم‌هاب</h2>
        </div>
        <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
          از این بخش می‌توانید بازی‌های نشان‌شده خود را مدیریت کنید، وضعیت درخواست‌های نقد و بررسی ارسالی‌تان را دنبال نمایید و اطلاعات پروفایل خود را به‌روزرسانی کنید.
        </p>
      </div>

      {/* آخرین بازی‌های نشان شده */}
      <div className="bg-gray-900/40 backdrop-blur-xl border border-gray-800 rounded-2xl sm:rounded-3xl p-4 sm:p-6">
        <div className="flex items-center justify-between mb-5 pb-3 border-b border-gray-800">
          <div className="flex items-center gap-2">
            <Bookmark className="w-5 h-5 text-pink-400" />
            <h3 className="text-sm sm:text-base font-black text-white">آخرین بازی‌های نشان‌شده</h3>
          </div>
          <button
            onClick={() => setActiveTab('bookmarks')}
            className="text-xs text-green-400 hover:underline cursor-pointer"
          >
            مشاهده همه ({stats.totalBookmarks})
          </button>
        </div>

        {(dashboardData?.bookmarks || []).length === 0 ? (
          <div className="text-center py-8 text-gray-500 text-xs flex flex-col items-center gap-3">
            <Bookmark className="w-8 h-8 text-gray-700" />
            <span>شما هنوز هیچ بازی‌ای را به لیست نشان‌شده‌های خود اضافه نکرده‌اید.</span>
            <Link
              href="/games"
              className="px-4 py-2 bg-gray-900 hover:bg-gray-800 text-gray-300 hover:text-white rounded-xl border border-gray-800 text-xs font-bold transition-all"
            >
              کاتالوگ بازی‌ها
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {dashboardData.bookmarks.slice(0, 4).map((game) => (
              <div
                key={game._id}
                className="p-3 bg-gray-950/80 border border-gray-800/80 rounded-2xl flex items-center gap-3 hover:border-gray-700 transition-all group"
              >
                <div className="w-14 h-16 rounded-xl overflow-hidden bg-gray-900 border border-gray-800 shrink-0">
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
                <div className="flex flex-col gap-1 flex-1 overflow-hidden">
                  <Link
                    href={`/games/${game.slug || game._id}`}
                    className="font-bold text-xs sm:text-sm text-white truncate hover:text-green-400 transition-colors"
                  >
                    {game.title}
                  </Link>
                  <span className="text-[11px] text-gray-400 truncate">
                    {game.category?.title || (game.genres && game.genres[0]) || 'بازی'}
                  </span>
                  <div className="flex items-center gap-1 text-[11px] text-green-400 font-bold">
                    ★ امتیاز: {game.siteScore || game.ratingAverage || '8.5'}
                  </div>
                </div>
                <button
                  onClick={() => handleRemoveBookmark(game._id)}
                  className="p-2 text-gray-500 hover:text-red-400 rounded-lg hover:bg-red-500/10 transition-colors cursor-pointer shrink-0"
                  title="حذف از نشان‌شده‌ها"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* آخرین درخواست‌های ارسالی */}
      <div className="bg-gray-900/40 backdrop-blur-xl border border-gray-800 rounded-2xl sm:rounded-3xl p-4 sm:p-6">
        <div className="flex items-center justify-between mb-5 pb-3 border-b border-gray-800">
          <div className="flex items-center gap-2">
            <Send className="w-5 h-5 text-green-400" />
            <h3 className="text-sm sm:text-base font-black text-white">آخرین درخواست‌های بررسی شما</h3>
          </div>
          <button
            onClick={() => setActiveTab('requests')}
            className="text-xs text-green-400 hover:underline cursor-pointer"
          >
            مشاهده همه ({stats.totalRequests})
          </button>
        </div>

        {(dashboardData?.requests || []).length === 0 ? (
          <div className="text-center py-8 text-gray-500 text-xs">
            هنوز هیچ درخواست نقد و بررسی‌ای ثبت نکرده‌اید.
          </div>
        ) : (
          <div className="flex flex-col gap-2.5">
            {dashboardData.requests.slice(0, 3).map((req) => (
              <div
                key={req._id}
                className="p-3.5 bg-gray-950/80 border border-gray-800/80 rounded-2xl flex flex-wrap sm:flex-nowrap items-center justify-between gap-3"
              >
                <div className="flex flex-col gap-1">
                  <span className="font-bold text-xs sm:text-sm text-white">{req.title}</span>
                  <div className="flex items-center gap-2 text-xs text-gray-400">
                    <span>پلتفرم: {req.platform}</span>
                    <span>•</span>
                    <span>👍 {req.votes || 1} رای</span>
                  </div>
                </div>
                {getStatusBadge(req.status)}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
