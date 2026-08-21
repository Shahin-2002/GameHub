'use client';

import { MessageSquare, Gamepad2 } from 'lucide-react';
import Link from 'next/link';

export default function CommentsTab({ dashboardData, stats }) {
  return (
    <div className="bg-gray-900/40 backdrop-blur-xl border border-gray-800 rounded-2xl sm:rounded-3xl p-4 sm:p-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-4 mb-6 pb-4 border-b border-gray-800">
        <div className="flex items-center gap-2.5 sm:gap-3">
          <MessageSquare className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-400 shrink-0" />
          <h2 className="text-base sm:text-xl font-black text-white">دیدگاه‌ها و نظرات ثبت‌شده شما</h2>
        </div>
        <span className="text-xs text-gray-400 font-mono font-bold">
          {stats.totalComments} دیدگاه
        </span>
      </div>

      {(dashboardData?.comments || []).length === 0 ? (
        <div className="text-center py-12 sm:py-16 text-gray-500 text-xs flex flex-col items-center gap-3">
          <MessageSquare className="w-10 h-10 sm:w-12 sm:h-12 text-gray-700" />
          <span className="text-sm">هنوز هیچ دیدگاهی برای بازی‌ها ثبت نکرده‌اید.</span>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {dashboardData.comments.map((cmt) => (
            <div
              key={cmt._id}
              className="p-3.5 sm:p-4 bg-gray-950/80 border border-gray-800/80 rounded-2xl flex flex-col gap-2.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 overflow-hidden">
                  <Gamepad2 className="w-4 h-4 text-green-400 shrink-0" />
                  {cmt.game ? (
                    <Link
                      href={`/games/${cmt.game.slug || cmt.game._id}`}
                      className="font-bold text-xs sm:text-sm text-white hover:text-green-400 transition-colors truncate"
                    >
                      بازی: {cmt.game.title}
                    </Link>
                  ) : (
                    <span className="font-bold text-xs sm:text-sm text-gray-400">بازی حذف شده</span>
                  )}
                </div>
                <span className="text-[10px] sm:text-[11px] text-gray-500 font-mono">
                  {new Date(cmt.createdAt).toLocaleDateString('fa-IR')}
                </span>
              </div>

              <p className="text-xs text-gray-300 leading-relaxed bg-gray-900/60 p-3 rounded-xl border border-gray-800 break-words">
                {cmt.body}
              </p>

              <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] sm:text-[11px] pt-1">
                <span className="text-yellow-400 font-bold">
                  ★ امتیاز داده شده: {cmt.score || 5} از ۵
                </span>
                {cmt.isAccepted === 1 ? (
                  <span className="text-green-400 font-bold">✓ تایید و منتشر شده</span>
                ) : cmt.isAccepted === -1 ? (
                  <span className="text-red-400 font-bold">✗ رد شده</span>
                ) : (
                  <span className="text-yellow-400 font-bold">⏳ در انتظار تایید ادمین</span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
