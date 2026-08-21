'use client';

import { MessageSquare, AlertTriangle, CornerDownLeft, X } from 'lucide-react';

export default function CommentDetailModal({
  comment,
  onClose,
  handleUpdateCommentStatus,
}) {
  if (!comment) return null;

  return (
    <div className="fixed inset-0 bg-black/85 backdrop-blur-md z-[99999] flex items-center justify-center p-3 sm:p-4">
      <div className="bg-gray-950 border border-green-500/30 rounded-2xl sm:rounded-3xl p-5 sm:p-8 max-w-xl w-full shadow-[0_0_50px_rgba(74,222,128,0.25)] flex flex-col gap-4 sm:gap-5 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between pb-3.5 sm:pb-4 border-b border-gray-800">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-green-500/10 border border-green-500/30 flex items-center justify-center text-green-400 shrink-0">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-black text-white">
                بررسی دیدگاه: {comment.game?.title || 'بازی'}
              </h3>
              <div className="flex flex-wrap items-center gap-2 mt-0.5">
                {!comment.isAnswer && (
                  <span className="text-[11px] text-yellow-400 font-bold">
                    امتیاز کاربر: ★ {comment.score || 9} از ۱۰
                  </span>
                )}
                {comment.isSpoiler && (
                  <span className="px-2 py-0.5 bg-red-500/20 text-red-400 border border-red-500/30 rounded-md text-[10px] font-bold flex items-center gap-1">
                    <AlertTriangle className="w-3 h-3" />
                    علامت‌گذاری شده به عنوان اسپویلر
                  </span>
                )}
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-white bg-gray-900 rounded-xl cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* اطلاعات کاربر */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-gray-900/50 p-3.5 rounded-2xl border border-gray-800/80 text-xs">
          <div>
            <span className="text-gray-500 block mb-1">کاربر نویسنده:</span>
            <span className="text-white font-bold">
              {comment.user?.name || comment.user?.username || 'کاربر'}
            </span>
          </div>
          <div>
            <span className="text-gray-500 block mb-1">ایمیل:</span>
            <span className="text-gray-300 font-mono text-[11px]">
              {comment.user?.email || 'نامشخص'}
            </span>
          </div>
          <div>
            <span className="text-gray-500 block mb-1">تاریخ ارسال:</span>
            <span className="text-gray-300">
              {new Date(comment.createdAt).toLocaleDateString('fa-IR')}
            </span>
          </div>
          <div>
            <span className="text-gray-500 block mb-1">وضعیت فعلی:</span>
            <span className="text-green-400 font-bold">
              {comment.isAccepted === 1
                ? 'منتشر شده'
                : comment.isAccepted === -1
                ? 'رد شده'
                : 'در انتظار بررسی'}
            </span>
          </div>
        </div>

        {/* اگر این دیدگاه ریپلای به پیام دیگری است */}
        {comment.isAnswer && (
          <div className="bg-gray-900/80 p-4 rounded-2xl border border-green-500/30 space-y-2">
            <div className="flex items-center gap-2 text-green-400 text-xs font-bold">
              <CornerDownLeft className="w-4 h-4" />
              <span>این پیام پاسخی است به دیدگاه زیر:</span>
            </div>

            {comment.mainComment ? (
              <div className="bg-black/50 p-3 rounded-xl border border-gray-800 space-y-1.5 text-xs">
                <div className="flex items-center justify-between text-gray-400 text-[11px]">
                  <span className="text-white font-bold">
                    {comment.mainComment.user?.name || comment.mainComment.user?.username || 'کاربر گیم‌هاب'}
                  </span>
                  {comment.mainComment.createdAt && (
                    <span>
                      {new Date(comment.mainComment.createdAt).toLocaleDateString('fa-IR')}
                    </span>
                  )}
                </div>
                <p className="text-gray-300 text-xs leading-relaxed whitespace-pre-wrap">
                  {comment.mainComment.body}
                </p>
              </div>
            ) : (
              <p className="text-gray-500 text-xs italic">
                دیدگاه اصلی اولیه ممکن است از سیستم حذف شده باشد.
              </p>
            )}
          </div>
        )}

        {/* متن دیدگاه اصلی یا پاسخ */}
        <div>
          <span className="text-xs text-gray-400 font-bold block mb-2">
            {comment.isAnswer ? 'متن پاسخ کاربر:' : 'متن دیدگاه کاربر:'}
          </span>
          <div className="bg-gray-900/80 p-4 rounded-2xl border border-gray-800 text-gray-200 text-xs sm:text-sm leading-relaxed whitespace-pre-wrap max-h-60 overflow-y-auto">
            {comment.body}
          </div>
        </div>

        <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                handleUpdateCommentStatus(comment._id, 1);
                onClose();
              }}
              className="flex-1 sm:flex-initial px-4 py-2 bg-green-500 hover:bg-green-400 text-black font-black rounded-xl text-xs transition-all cursor-pointer text-center"
            >
              تایید و انتشار
            </button>
            <button
              type="button"
              onClick={() => {
                handleUpdateCommentStatus(comment._id, -1);
                onClose();
              }}
              className="flex-1 sm:flex-initial px-4 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-400 border border-red-500/40 font-bold rounded-xl text-xs transition-all cursor-pointer text-center"
            >
              رد دیدگاه
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-gray-900 text-gray-300 font-bold rounded-xl text-xs hover:bg-gray-800 transition-all cursor-pointer text-center"
          >
            بستن
          </button>
        </div>
      </div>
    </div>
  );
}
