'use client';

import { Gamepad2, X } from 'lucide-react';

export default function RequestDetailModal({ request, onClose }) {
  if (!request) return null;

  return (
    <div className="fixed inset-0 bg-black/85 backdrop-blur-md z-[99999] flex items-center justify-center p-3 sm:p-4">
      <div className="bg-gray-950 border border-green-500/30 rounded-2xl sm:rounded-3xl p-5 sm:p-8 max-w-lg w-full shadow-[0_0_50px_rgba(74,222,128,0.25)] flex flex-col gap-4 sm:gap-5 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between pb-3.5 sm:pb-4 border-b border-gray-800">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-green-500/10 border border-green-500/30 flex items-center justify-center text-green-400 shrink-0">
              <Gamepad2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-black text-white">{request.title}</h3>
              <span className="text-[11px] text-gray-400">
                پلتفرم: {request.platform} • {request.requestTypeLabel || request.requestType}
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-white bg-gray-900 rounded-xl cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* اطلاعات درخواست‌دهنده */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-gray-900/50 p-3.5 rounded-2xl border border-gray-800/80 text-xs">
          <div>
            <span className="text-gray-500 block mb-1">ارسال کننده:</span>
            <span className="text-white font-bold">
              {request.user?.name || request.userName || 'کاربر مهمان'}
            </span>
          </div>
          <div>
            <span className="text-gray-500 block mb-1">ایمیل جهت اطلاع:</span>
            <span className="text-gray-300 font-mono text-[11px]">
              {request.email || 'ثبت نشده'}
            </span>
          </div>
          <div>
            <span className="text-gray-500 block mb-1">تعداد آرا:</span>
            <span className="text-green-400 font-bold font-mono">
              👍 {request.votes || 1} رای
            </span>
          </div>
          <div>
            <span className="text-gray-500 block mb-1">تاریخ ثبت:</span>
            <span className="text-gray-300">
              {new Date(request.createdAt).toLocaleDateString('fa-IR')}
            </span>
          </div>
        </div>

        {/* متن کامل توضیحات */}
        <div>
          <span className="text-xs text-gray-400 font-bold block mb-2">توضیحات و نکات کاربر:</span>
          <div className="bg-gray-900/80 p-4 rounded-2xl border border-gray-800 text-gray-200 text-xs sm:text-sm leading-relaxed whitespace-pre-wrap max-h-60 overflow-y-auto">
            {request.description || 'توضیحاتی برای این درخواست ثبت نشده است.'}
          </div>
        </div>

        <div className="pt-2 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto px-5 py-2.5 bg-green-500 text-black font-black rounded-xl text-xs hover:bg-green-400 transition-all cursor-pointer shadow-[0_0_20px_rgba(74,222,128,0.2)]"
          >
            بستن
          </button>
        </div>
      </div>
    </div>
  );
}
