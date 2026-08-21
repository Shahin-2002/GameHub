'use client';

import { useState } from 'react';
import {
  RefreshCw,
  AlertTriangle,
  CornerDownLeft,
  Eye,
  Trash2,
  Check,
  X,
  MessageSquare,
  Search,
  Star,
  Gamepad2,
  User,
  Calendar,
} from 'lucide-react';
import Link from 'next/link';

export default function AdminCommentsTab({
  commentsList,
  fetchComments,
  setSelectedCommentModal,
  handleUpdateCommentStatus,
  handleDeleteComment,
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL'); // ALL, pending, accepted, rejected, spoiler

  const filteredComments = commentsList.filter((cmt) => {
    const term = searchTerm.toLowerCase().trim();
    const matchesSearch =
      !term ||
      cmt.body?.toLowerCase().includes(term) ||
      cmt.game?.title?.toLowerCase().includes(term) ||
      cmt.user?.name?.toLowerCase().includes(term) ||
      cmt.user?.username?.toLowerCase().includes(term) ||
      cmt.user?.email?.toLowerCase().includes(term);

    let matchesStatus = true;
    if (statusFilter === 'pending') matchesStatus = cmt.isAccepted === 0;
    else if (statusFilter === 'accepted') matchesStatus = cmt.isAccepted === 1;
    else if (statusFilter === 'rejected') matchesStatus = cmt.isAccepted === -1;
    else if (statusFilter === 'spoiler') matchesStatus = Boolean(cmt.isSpoiler);

    return matchesSearch && matchesStatus;
  });

  const pendingCount = commentsList.filter((c) => c.isAccepted === 0).length;
  const acceptedCount = commentsList.filter((c) => c.isAccepted === 1).length;
  const rejectedCount = commentsList.filter((c) => c.isAccepted === -1).length;
  const spoilerCount = commentsList.filter((c) => c.isSpoiler).length;

  return (
    <div className="flex flex-col gap-4 sm:gap-6">
      {/* هدر بخش دیدگاه‌ها + سرچ + دکمه تازه‌سازی */}
      <div className="flex flex-col gap-3.5 bg-gray-900/40 p-4 sm:p-5 rounded-2xl sm:rounded-3xl border border-gray-800 backdrop-blur-xl">
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 sm:gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400 shrink-0">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-black text-white">
                بررسی و تایید دیدگاه‌های کاربران
              </h3>
              <p className="text-[11px] sm:text-xs text-gray-400">
                در انتظار بررسی: <span className="text-yellow-400 font-bold font-mono">{pendingCount}</span> نظر
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            {/* سرچ‌بار */}
            <div className="relative flex-1 sm:w-64">
              <Search className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                placeholder="جستجوی متن، بازی، کاربر..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-gray-950/80 border border-gray-800 rounded-xl pr-9 pl-3 py-2 text-xs text-white placeholder-gray-500 focus:border-purple-500/50 focus:outline-none transition-colors"
              />
            </div>

            <button
              onClick={fetchComments}
              className="flex items-center justify-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 text-gray-300 hover:text-white rounded-xl text-xs font-bold transition-all cursor-pointer shrink-0"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>تازه‌سازی</span>
            </button>
          </div>
        </div>

        {/* فیلتر سریع وضعیت دیدگاه‌ها */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 pt-1 scrollbar-none text-xs border-t border-gray-800/60">
          <span className="text-gray-500 text-[11px] font-bold shrink-0 ml-1">فیلتر:</span>
          {[
            { id: 'ALL', label: 'همه', count: commentsList.length },
            { id: 'pending', label: 'در انتظار تایید', count: pendingCount, highlight: 'yellow' },
            { id: 'accepted', label: 'منتشر شده', count: acceptedCount },
            { id: 'rejected', label: 'رد شده', count: rejectedCount },
            { id: 'spoiler', label: 'حاوی اسپویلر', count: spoilerCount, highlight: 'red' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setStatusFilter(tab.id)}
              className={`px-3 py-1 rounded-lg text-[11px] font-bold transition-all shrink-0 cursor-pointer border ${
                statusFilter === tab.id
                  ? 'bg-purple-500/20 text-purple-400 border-purple-500/40 shadow-[0_0_10px_rgba(168,85,247,0.15)]'
                  : 'bg-gray-950 text-gray-400 border-gray-800 hover:text-white'
              }`}
            >
              {tab.label} ({tab.count})
            </button>
          ))}
        </div>
      </div>

      {/* ===================== نمای موبایل و تبلت: کارت‌های دیدگاه (Mobile Cards) ===================== */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:hidden gap-3.5">
        {filteredComments.map((cmt) => (
          <div
            key={cmt._id}
            className={`p-4 rounded-2xl border transition-all flex flex-col justify-between gap-3.5 backdrop-blur-xl shadow-lg ${
              cmt.isAccepted === 0
                ? 'bg-yellow-950/15 border-yellow-500/30'
                : cmt.isAccepted === -1
                ? 'bg-red-950/15 border-red-500/30'
                : 'bg-gray-900/40 border-gray-800'
            }`}
          >
            {/* اطلاعات بازی و وضعیت */}
            <div className="flex items-start justify-between gap-2">
              <div className="overflow-hidden flex-1">
                <div className="flex items-center gap-1.5">
                  <Gamepad2 className="w-3.5 h-3.5 text-green-400 shrink-0" />
                  <span className="font-black text-white text-xs sm:text-sm truncate">
                    {cmt.game?.title || 'بازی نامشخص'}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-[10px] text-gray-500 mt-0.5">
                  <span className="font-mono">{new Date(cmt.createdAt).toLocaleDateString('fa-IR')}</span>
                  {cmt.user && (
                    <>
                      <span>•</span>
                      <span className="text-gray-300 font-bold truncate max-w-[120px]">
                        {cmt.user.name || cmt.user.username}
                      </span>
                    </>
                  )}
                </div>
              </div>

              {/* نشان‌ها */}
              <div className="flex flex-col items-end gap-1 shrink-0">
                {cmt.isAccepted === 1 ? (
                  <span className="px-2 py-0.5 bg-green-500/15 text-green-400 border border-green-500/30 rounded-lg text-[10px] font-bold">
                    منتشر شده
                  </span>
                ) : cmt.isAccepted === -1 ? (
                  <span className="px-2 py-0.5 bg-red-500/15 text-red-400 border border-red-500/30 rounded-lg text-[10px] font-bold">
                    رد شده
                  </span>
                ) : (
                  <span className="px-2 py-0.5 bg-yellow-500/20 text-yellow-400 border border-yellow-500/40 rounded-lg text-[10px] font-bold animate-pulse">
                    در انتظار تایید
                  </span>
                )}

                {cmt.isSpoiler && (
                  <span className="px-1.5 py-0.2 bg-red-500/20 text-red-400 border border-red-500/40 rounded text-[9px] font-bold flex items-center gap-1">
                    <AlertTriangle className="w-2.5 h-2.5" />
                    اسپویل
                  </span>
                )}
              </div>
            </div>

            {/* امتیاز یا ریپلای والد */}
            {cmt.isAnswer && cmt.mainComment ? (
              <div className="p-2 bg-gray-950/80 rounded-xl border border-gray-800/80 text-[10px] text-gray-400 flex items-center gap-1.5 truncate">
                <CornerDownLeft className="w-3 h-3 text-green-400 shrink-0" />
                <span className="font-bold text-gray-300 shrink-0">
                  در پاسخ به {cmt.mainComment.user?.name || cmt.mainComment.user?.username || 'کاربر'}:
                </span>
                <span className="truncate text-gray-400">"{cmt.mainComment.body}"</span>
              </div>
            ) : (
              cmt.score && (
                <div className="flex items-center gap-1 text-[11px] font-mono text-yellow-400 font-bold">
                  <Star className="w-3.5 h-3.5 fill-yellow-400 stroke-none" />
                  <span>امتیاز کاربر: {cmt.score} از ۱۰</span>
                </div>
              )
            )}

            {/* متن دیدگاه */}
            <div className="bg-gray-950/60 p-2.5 rounded-xl border border-gray-800/80">
              <p className="text-gray-200 text-xs line-clamp-3 leading-relaxed">
                {cmt.body}
              </p>
            </div>

            {/* دکمه‌های عملیات مدیریت دیدگاه */}
            <div className="flex items-center gap-2 pt-1 border-t border-gray-800/80">
              {cmt.isAccepted !== 1 && (
                <button
                  onClick={() => handleUpdateCommentStatus(cmt._id, 1)}
                  className="flex-1 py-2 bg-green-500/20 hover:bg-green-500/30 text-green-400 border border-green-500/40 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1 shadow-[0_0_10px_rgba(74,222,128,0.1)]"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>تایید و انتشار</span>
                </button>
              )}

              {cmt.isAccepted !== -1 && (
                <button
                  onClick={() => handleUpdateCommentStatus(cmt._id, -1)}
                  className="flex-1 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>رد نظر</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => setSelectedCommentModal(cmt)}
                className="p-2 bg-gray-800 hover:bg-gray-700 text-gray-300 hover:text-white rounded-xl transition-all cursor-pointer shrink-0 border border-gray-700"
                title="مشاهده متن کامل و جزئیات"
              >
                <Eye className="w-4 h-4" />
              </button>

              <button
                onClick={() => handleDeleteComment(cmt._id)}
                className="p-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 rounded-xl transition-all cursor-pointer shrink-0"
                title="حذف دیدگاه"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}

        {filteredComments.length === 0 && (
          <div className="col-span-full bg-gray-900/40 border border-gray-800 rounded-2xl p-8 text-center text-gray-500 text-xs">
            هیچ دیدگاهی با این مشخصات یافت نشد.
          </div>
        )}
      </div>

      {/* ===================== نمای دسکتاپ: جدول کامل دیدگاه‌ها (Desktop Table) ===================== */}
      <div className="hidden lg:block bg-gray-900/40 backdrop-blur-xl border border-gray-800 rounded-3xl overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-right text-xs">
            <thead className="bg-gray-950/80 text-gray-400 border-b border-gray-800">
              <tr>
                <th className="p-4">بازی مربوطه</th>
                <th className="p-4">کاربر</th>
                <th className="p-4 text-center">نوع / وضعیت</th>
                <th className="p-4 text-center">امتیاز</th>
                <th className="p-4">متن دیدگاه</th>
                <th className="p-4 text-center">تاریخ</th>
                <th className="p-4 text-center">وضعیت</th>
                <th className="p-4 text-center">عملیات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800/60">
              {filteredComments.map((cmt) => (
                <tr key={cmt._id} className="hover:bg-gray-800/30 transition-colors">
                  <td className="p-4">
                    <div className="font-bold text-white text-sm truncate max-w-[160px]">
                      {cmt.game?.title || 'بازی حذف شده'}
                    </div>
                    {cmt.game?.slug && (
                      <Link
                        href={`/games/${cmt.game.slug}`}
                        target="_blank"
                        className="text-green-400 hover:underline text-[11px] block mt-0.5 font-mono"
                      >
                        مشاهده بازی ↗
                      </Link>
                    )}
                  </td>
                  <td className="p-4">
                    <div className="text-white font-bold">{cmt.user?.name || cmt.user?.username || 'کاربر'}</div>
                    <div className="text-gray-500 text-[10px] font-mono">{cmt.user?.email || cmt.user?.username}</div>
                  </td>

                  {/* برچسب اسپویل و نوع دیدگاه */}
                  <td className="p-4 text-center">
                    <div className="flex flex-col items-center gap-1">
                      {cmt.isSpoiler ? (
                        <span className="px-2 py-0.5 bg-red-500/20 text-red-400 border border-red-500/40 rounded-lg text-[10px] font-bold flex items-center gap-1 shadow-[0_0_10px_rgba(239,68,68,0.2)]">
                          <AlertTriangle className="w-3 h-3" />
                          حاوی اسپویل
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 bg-gray-800 text-gray-400 rounded-lg text-[10px] font-bold">
                          بدون اسپویل
                        </span>
                      )}

                      {cmt.isAnswer && (
                        <span className="px-2 py-0.5 bg-green-500/10 text-green-400 border border-green-500/30 rounded-lg text-[10px] font-bold flex items-center gap-1">
                          <CornerDownLeft className="w-3 h-3" />
                          پاسخ به کاربر
                        </span>
                      )}
                    </div>
                  </td>

                  <td className="p-4 text-center">
                    {!cmt.isAnswer ? (
                      <span className="px-2.5 py-1 bg-yellow-500/10 text-yellow-400 border border-yellow-500/30 rounded-lg font-bold font-mono">
                        ★ {cmt.score || 9} / ۱۰
                      </span>
                    ) : (
                      <span className="text-gray-500 text-[11px]">-</span>
                    )}
                  </td>

                  <td className="p-4 max-w-[260px]">
                    <div className="space-y-1.5">
                      {cmt.isAnswer && cmt.mainComment && (
                        <div className="p-2 bg-gray-950/80 rounded-xl border border-gray-800/80 text-[11px] text-gray-400 flex items-center gap-1.5 truncate">
                          <CornerDownLeft className="w-3 h-3 text-green-400 shrink-0" />
                          <span className="font-bold text-gray-300 shrink-0">
                            در پاسخ به {cmt.mainComment.user?.name || cmt.mainComment.user?.username || 'کاربر'}:
                          </span>
                          <span className="truncate text-gray-400">"{cmt.mainComment.body}"</span>
                        </div>
                      )}

                      <div className="flex items-center gap-2">
                        <p className="text-gray-200 text-xs truncate flex-1" title={cmt.body}>
                          {cmt.body}
                        </p>
                        <button
                          type="button"
                          onClick={() => setSelectedCommentModal(cmt)}
                          className="px-2.5 py-1 bg-purple-500/10 hover:bg-purple-500/20 text-purple-400 border border-purple-500/30 rounded-lg text-[10px] font-bold shrink-0 transition-all cursor-pointer flex items-center gap-1"
                        >
                          <Eye className="w-3 h-3" />
                          <span>بررسی</span>
                        </button>
                      </div>
                    </div>
                  </td>

                  <td className="p-4 text-center text-gray-400 text-[11px] font-mono">
                    {new Date(cmt.createdAt).toLocaleDateString('fa-IR')}
                  </td>

                  <td className="p-4 text-center">
                    {cmt.isAccepted === 1 ? (
                      <span className="px-2.5 py-1 bg-green-500/15 text-green-400 border border-green-500/30 rounded-lg font-bold text-[11px]">
                        منتشر شده
                      </span>
                    ) : cmt.isAccepted === -1 ? (
                      <span className="px-2.5 py-1 bg-red-500/15 text-red-400 border border-red-500/30 rounded-lg font-bold text-[11px]">
                        رد شده
                      </span>
                    ) : (
                      <span className="px-2.5 py-1 bg-yellow-500/15 text-yellow-400 border border-yellow-500/30 rounded-lg font-bold text-[11px] animate-pulse">
                        در انتظار
                      </span>
                    )}
                  </td>

                  <td className="p-4 text-center">
                    <div className="flex items-center justify-center gap-1.5">
                      {cmt.isAccepted !== 1 && (
                        <button
                          onClick={() => handleUpdateCommentStatus(cmt._id, 1)}
                          className="px-3 py-1.5 bg-green-500/20 hover:bg-green-500/30 text-green-400 border border-green-500/40 rounded-xl text-xs font-bold transition-all cursor-pointer"
                          title="تایید و انتشار دیدگاه"
                        >
                          تایید
                        </button>
                      )}

                      {cmt.isAccepted !== -1 && (
                        <button
                          onClick={() => handleUpdateCommentStatus(cmt._id, -1)}
                          className="px-3 py-1.5 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30 rounded-xl text-xs font-bold transition-all cursor-pointer"
                          title="رد دیدگاه"
                        >
                          رد
                        </button>
                      )}

                      <button
                        onClick={() => handleDeleteComment(cmt._id)}
                        className="p-2 text-gray-500 hover:text-red-400 hover:bg-red-500/10 rounded-xl transition-all cursor-pointer"
                        title="حذف دیدگاه"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredComments.length === 0 && (
                <tr>
                  <td colSpan={8} className="text-center p-8 text-gray-500 text-xs">
                    هیچ دیدگاهی با این مشخصات یافت نشد.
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
