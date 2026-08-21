'use client';

import { useState } from 'react';
import {
  Search,
  Plus,
  Gamepad2,
  Edit,
  Trash2,
  Layers,
  Star,
  Cpu,
  Eye,
  Calendar,
} from 'lucide-react';
import Link from 'next/link';

export default function AdminGamesTab({
  games,
  searchTerm,
  setSearchTerm,
  handleOpenCreateModal,
  handleOpenEditModal,
  handleDeleteGame,
}) {
  const [selectedGenreFilter, setSelectedGenreFilter] = useState('ALL');

  // استخراج تمام ژانرهای یکتا برای فیلتر سریع
  const allGenres = Array.from(
    new Set(
      games
        .flatMap((g) => (Array.isArray(g.genres) ? g.genres : []))
        .filter(Boolean)
    )
  );

  const filteredGames = games.filter((g) => {
    const matchesSearch =
      g.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      g.slug?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      g.developer?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesGenre =
      selectedGenreFilter === 'ALL' ||
      (Array.isArray(g.genres) && g.genres.includes(selectedGenreFilter));

    return matchesSearch && matchesGenre;
  });

  return (
    <div className="flex flex-col gap-4 sm:gap-6">
      {/* هدر اکشن‌ها، فیلتر و جستجو */}
      <div className="flex flex-col gap-3.5 bg-gray-900/40 p-4 sm:p-5 rounded-2xl sm:rounded-3xl border border-gray-800 backdrop-blur-xl">
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 sm:gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-green-500/10 border border-green-500/30 flex items-center justify-center text-green-400 shrink-0">
              <Gamepad2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-black text-white">
                کاتالوگ و فهرست بازی‌ها
              </h3>
              <p className="text-[11px] sm:text-xs text-gray-400">
                مجموع: <span className="text-green-400 font-bold font-mono">{games.length}</span> عنوان بازی منتشر شده
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            {/* باکس جستجو */}
            <div className="relative flex-1 sm:w-64">
              <Search className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                placeholder="جستجوی عنوان، اسلاگ، سازنده..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-gray-950/80 border border-gray-800 rounded-xl pr-9 pl-3 py-2.5 text-xs text-white placeholder-gray-500 focus:border-green-500/50 focus:outline-none transition-colors"
              />
            </div>

            {/* دکمه افزودن بازی جدید */}
            <button
              onClick={handleOpenCreateModal}
              className="flex items-center justify-center gap-2 px-5 py-2.5 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-400 hover:to-emerald-400 text-black font-black rounded-xl text-xs transition-all cursor-pointer shadow-[0_0_25px_rgba(74,222,128,0.3)] hover:scale-[1.02] shrink-0"
            >
              <Plus className="w-4 h-4 stroke-[3]" />
              <span>افزودن بازی جدید</span>
            </button>
          </div>
        </div>

        {/* فیلتر سریع ژانرها */}
        {allGenres.length > 0 && (
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 pt-1 scrollbar-none text-xs border-t border-gray-800/60">
            <span className="text-gray-500 text-[11px] font-bold shrink-0 ml-1">فیلتر سبک:</span>
            <button
              onClick={() => setSelectedGenreFilter('ALL')}
              className={`px-3 py-1 rounded-lg text-[11px] font-bold transition-all shrink-0 cursor-pointer border ${
                selectedGenreFilter === 'ALL'
                  ? 'bg-green-500/20 text-green-400 border-green-500/40 shadow-[0_0_10px_rgba(74,222,128,0.15)]'
                  : 'bg-gray-950 text-gray-400 border-gray-800 hover:text-white'
              }`}
            >
              همه ({games.length})
            </button>
            {allGenres.map((genre, idx) => {
              const count = games.filter(
                (g) => Array.isArray(g.genres) && g.genres.includes(genre)
              ).length;
              return (
                <button
                  key={idx}
                  onClick={() => setSelectedGenreFilter(genre)}
                  className={`px-3 py-1 rounded-lg text-[11px] font-bold transition-all shrink-0 cursor-pointer border ${
                    selectedGenreFilter === genre
                      ? 'bg-green-500/20 text-green-400 border-green-500/40 shadow-[0_0_10px_rgba(74,222,128,0.15)]'
                      : 'bg-gray-950 text-gray-400 border-gray-800 hover:text-white'
                  }`}
                >
                  {genre} ({count})
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* ===================== نمای موبایل و تبلت: کارت‌های مدرن بازی (Cards Grid) ===================== */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:hidden gap-3.5">
        {filteredGames.map((game) => {
          const coverImg = game.image
            ? game.image.startsWith('http')
              ? game.image
              : `http://localhost:5000/games/covers/${game.image}`
            : null;

          return (
            <div
              key={game._id}
              className="bg-gray-900/40 border border-gray-800 hover:border-gray-700/80 rounded-2xl p-4 flex flex-col justify-between gap-3.5 transition-all shadow-lg backdrop-blur-xl"
            >
              {/* بخش بالا: کاور، نام و امتیاز */}
              <div className="flex gap-3">
                {/* کاور بازی */}
                <div className="w-16 h-20 sm:w-20 sm:h-24 rounded-xl bg-gray-950 border border-gray-800 overflow-hidden shrink-0 relative group">
                  {coverImg ? (
                    <img
                      src={coverImg}
                      alt={game.title}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.style.display = 'none';
                      }}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-green-400">
                      <Gamepad2 className="w-8 h-8 opacity-40" />
                    </div>
                  )}
                  {game.status && (
                    <span className="absolute bottom-1 right-1 left-1 bg-black/80 backdrop-blur-xs text-[9px] font-bold text-center py-0.5 rounded text-gray-300 truncate">
                      {game.status === 'released' ? 'منتشر شده' : game.status}
                    </span>
                  )}
                </div>

                {/* عنوان و مشخصات */}
                <div className="flex-1 overflow-hidden flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-1.5">
                      <h4 className="font-black text-white text-xs sm:text-sm truncate">
                        {game.title}
                      </h4>
                      <span className="px-2 py-0.5 bg-green-500/10 text-green-400 border border-green-500/30 rounded-lg text-[10px] font-mono font-black shrink-0 flex items-center gap-1">
                        <Star className="w-2.5 h-2.5 fill-green-400 stroke-none" />
                        {game.siteScore || game.ratingAverage || '8.5'}
                      </span>
                    </div>
                    <span className="text-gray-500 text-[10px] font-mono truncate block mb-1.5">
                      /{game.slug}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5 text-[10px]">
                    {Array.isArray(game.genres) && game.genres.length > 0 ? (
                      <span className="px-2 py-0.5 bg-green-500/10 text-green-400 rounded-md border border-green-500/30 font-bold">
                        {game.genres.slice(0, 2).join(' • ')}
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 bg-gray-800/80 text-gray-400 rounded-md">عمومی</span>
                    )}
                    {game.developer && (
                      <span className="text-gray-400 truncate max-w-[120px]">
                        {game.developer}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* پلتفرم‌ها و متارنک */}
              <div className="bg-gray-950/60 p-2.5 rounded-xl border border-gray-800/80 flex items-center justify-between gap-2 text-[11px]">
                <div className="flex flex-wrap gap-1 overflow-hidden max-h-6">
                  {Array.isArray(game.platforms) && game.platforms.length > 0 ? (
                    game.platforms.slice(0, 3).map((p, idx) => (
                      <span
                        key={idx}
                        className="px-1.5 py-0.5 bg-gray-900 text-gray-300 rounded text-[9px] border border-gray-800"
                      >
                        {p}
                      </span>
                    ))
                  ) : (
                    <span className="text-gray-500 text-[10px]">پلتفرم نامشخص</span>
                  )}
                  {Array.isArray(game.platforms) && game.platforms.length > 3 && (
                    <span className="text-[9px] text-gray-500 self-center">
                      +{game.platforms.length - 3}
                    </span>
                  )}
                </div>

                {game.metaScore && (
                  <span className="text-[10px] text-emerald-400 font-mono font-bold shrink-0 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                    متا: {game.metaScore}
                  </span>
                )}
              </div>

              {/* دکمه‌های عملیات سریع */}
              <div className="flex items-center gap-2 pt-1 border-t border-gray-800/80">
                <button
                  onClick={() => handleOpenEditModal(game)}
                  className="flex-1 py-2 bg-yellow-500/10 hover:bg-yellow-500/20 text-yellow-400 border border-yellow-500/30 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <Edit className="w-3.5 h-3.5" />
                  <span>ویرایش بازی</span>
                </button>

                <Link
                  href={`/games/${game.slug || game._id}`}
                  target="_blank"
                  className="p-2 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-xl transition-all cursor-pointer shrink-0"
                  title="مشاهده صفحه عمومی بازی"
                >
                  <Eye className="w-4 h-4" />
                </Link>

                <button
                  onClick={() => handleDeleteGame(game._id)}
                  className="p-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 rounded-xl transition-all cursor-pointer shrink-0"
                  title="حذف بازی از کاتالوگ"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}

        {filteredGames.length === 0 && (
          <div className="col-span-full bg-gray-900/40 border border-gray-800 rounded-2xl p-8 text-center text-gray-500 text-xs">
            هیچ بازی‌ای با این مشخصات یافت نشد.
          </div>
        )}
      </div>

      {/* ===================== نمای دسکتاپ: جدول کامل کاتالوگ (Desktop Table) ===================== */}
      <div className="hidden lg:block bg-gray-900/40 backdrop-blur-xl border border-gray-800 rounded-3xl overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-right text-xs table-auto">
            <thead className="bg-gray-950/80 text-gray-400 border-b border-gray-800">
              <tr>
                <th className="p-4 whitespace-nowrap min-w-[220px]">کاور و عنوان بازی</th>
                <th className="p-4 whitespace-nowrap min-w-[160px]">سبک‌ها و ژانرها</th>
                <th className="p-4 whitespace-nowrap min-w-[150px]">پلتفرم‌های مقصد</th>
                <th className="p-4 whitespace-nowrap min-w-[150px]">توسعه‌دهنده / ناشر</th>
                <th className="p-4 text-center whitespace-nowrap min-w-[100px]">نمره گیم‌هاب</th>
                <th className="p-4 text-center whitespace-nowrap min-w-[80px]">متارنک</th>
                <th className="p-4 text-center whitespace-nowrap min-w-[110px]">وضعیت</th>
                <th className="p-4 text-center whitespace-nowrap min-w-[130px]">عملیات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800/60">
              {filteredGames.map((game) => {
                const coverImg = game.image
                  ? game.image.startsWith('http')
                    ? game.image
                    : `http://localhost:5000/games/covers/${game.image}`
                  : null;

                return (
                  <tr key={game._id} className="hover:bg-gray-800/30 transition-colors">
                    {/* کاور و عنوان */}
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-14 rounded-xl bg-gray-950 border border-gray-800 flex items-center justify-center text-green-400 font-bold overflow-hidden shrink-0 shadow-md">
                          {coverImg ? (
                            <img
                              src={coverImg}
                              alt={game.title}
                              className="w-full h-full object-cover"
                              onError={(e) => {
                                e.target.style.display = 'none';
                              }}
                            />
                          ) : (
                            <Gamepad2 className="w-5 h-5 opacity-50" />
                          )}
                        </div>
                        <div className="overflow-hidden">
                          <span className="font-bold text-white block text-sm truncate max-w-[180px] xl:max-w-[240px]" title={game.title}>
                            {game.title}
                          </span>
                          <span className="text-gray-500 text-[11px] font-mono truncate block max-w-[180px] xl:max-w-[240px]">
                            /{game.slug}
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* سبک‌ها و ژانرها */}
                    <td className="p-4">
                      <div className="flex flex-wrap gap-1 max-w-[160px]">
                        {Array.isArray(game.genres) && game.genres.length > 0 ? (
                          game.genres.slice(0, 2).map((g, idx) => (
                            <span
                              key={idx}
                              className="px-2 py-0.5 bg-green-500/10 text-green-400 rounded-md font-bold border border-green-500/30 text-[10px] whitespace-nowrap"
                            >
                              {g}
                            </span>
                          ))
                        ) : (
                          <span className="text-gray-500 text-[10px]">عمومی</span>
                        )}
                        {Array.isArray(game.genres) && game.genres.length > 2 && (
                          <span className="text-[10px] text-gray-500 self-center font-mono">
                            +{game.genres.length - 2}
                          </span>
                        )}
                      </div>
                    </td>

                    {/* پلتفرم‌ها */}
                    <td className="p-4">
                      <div className="flex flex-wrap gap-1 max-w-[150px]">
                        {Array.isArray(game.platforms) && game.platforms.length > 0 ? (
                          game.platforms.slice(0, 2).map((p, idx) => (
                            <span
                              key={idx}
                              className="px-1.5 py-0.5 bg-gray-950 border border-gray-800 text-gray-300 rounded text-[10px] whitespace-nowrap"
                            >
                              {p}
                            </span>
                          ))
                        ) : (
                          <span className="text-gray-400 text-[10px]">{game.platforms || '-'}</span>
                        )}
                        {Array.isArray(game.platforms) && game.platforms.length > 2 && (
                          <span className="text-[10px] text-gray-500 self-center font-mono">
                            +{game.platforms.length - 2}
                          </span>
                        )}
                      </div>
                    </td>

                    {/* سازنده و موتور */}
                    <td className="p-4 text-gray-300">
                      <div className="font-bold truncate max-w-[140px]" title={game.developer || game.publisher}>
                        {game.developer || game.publisher || '-'}
                      </div>
                      {game.engine && (
                        <div className="text-[10px] text-green-400/80 font-mono mt-0.5 truncate max-w-[140px]">
                          {game.engine}
                        </div>
                      )}
                    </td>

                    {/* نمره سایت */}
                    <td className="p-4 text-center">
                      <span className="px-2.5 py-1 bg-green-500/10 text-green-400 border border-green-500/30 rounded-xl font-black font-mono inline-flex items-center gap-1 shadow-[0_0_12px_rgba(74,222,128,0.15)] whitespace-nowrap">
                        ★ {game.siteScore || game.ratingAverage || '8.5'}
                      </span>
                    </td>

                    {/* متارنک */}
                    <td className="p-4 text-center">
                      {game.metaScore ? (
                        <span className="px-2 py-0.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 rounded-lg font-mono font-bold text-xs">
                          {game.metaScore}
                        </span>
                      ) : (
                        <span className="text-gray-600 font-mono">-</span>
                      )}
                    </td>

                    {/* وضعیت */}
                    <td className="p-4 text-center">
                      <span
                        className={`px-2.5 py-1 rounded-lg text-[10px] font-bold whitespace-nowrap ${
                          game.status === 'released'
                            ? 'bg-green-500/10 text-green-400 border border-green-500/20'
                            : 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20'
                        }`}
                      >
                        {game.status === 'released' ? 'منتشر شده' : game.status || 'درحال آماده‌سازی'}
                      </span>
                    </td>

                    {/* عملیات */}
                    <td className="p-4 text-center">
                      <div className="flex items-center justify-center gap-1.5 whitespace-nowrap">
                        <Link
                          href={`/games/${game.slug || game._id}`}
                          target="_blank"
                          className="p-2 text-gray-400 hover:text-white hover:bg-gray-800 rounded-xl transition-all cursor-pointer"
                          title="مشاهده صفحه بازی"
                        >
                          <Eye className="w-4 h-4" />
                        </Link>
                        <button
                          onClick={() => handleOpenEditModal(game)}
                          className="p-2 text-yellow-400 hover:text-yellow-300 hover:bg-yellow-500/10 rounded-xl transition-all cursor-pointer"
                          title="ویرایش مشخصات و نقد بازی"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteGame(game._id)}
                          className="p-2 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-xl transition-all cursor-pointer"
                          title="حذف بازی"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}

              {filteredGames.length === 0 && (
                <tr>
                  <td colSpan={8} className="text-center p-8 text-gray-500 text-xs">
                    هیچ بازی‌ای با این مشخصات یافت نشد.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
