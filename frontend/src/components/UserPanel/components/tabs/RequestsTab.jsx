'use client';

import { Send } from 'lucide-react';
import Link from 'next/link';

export default function RequestsTab({ dashboardData, getStatusBadge }) {
  return (
    <div className="bg-gray-900/40 backdrop-blur-xl border border-gray-800 rounded-2xl sm:rounded-3xl p-4 sm:p-8">
      <div className="flex items-center justify-between gap-3 mb-6 pb-4 border-b border-gray-800">
        <div className="flex items-center gap-2.5 sm:gap-3">
          <Send className="w-5 h-5 sm:w-6 sm:h-6 text-green-400 shrink-0" />
          <h2 className="text-base sm:text-xl font-black text-white">
            درخواست‌های ثبت‌شده شما
          </h2>
        </div>
        <Link
          href="/request-game"
          className="px-3 sm:px-3.5 py-1.5 bg-green-500/20 text-green-400 hover:bg-green-500/30 border border-green-500/40 rounded-xl text-xs font-bold transition-all shrink-0"
        >
          + جدید
        </Link>
      </div>

      {(dashboardData?.requests || []).length === 0 ? (
        <div className="text-center py-12 sm:py-16 text-gray-500 text-xs flex flex-col items-center gap-3">
          <Send className="w-10 h-10 sm:w-12 sm:h-12 text-gray-700" />
          <span className="text-sm">هنوز هیچ درخواست بررسی بازی‌ای ثبت نکرده‌اید.</span>
          <Link
            href="/request-game"
            className="mt-2 px-5 py-2.5 bg-green-500 text-black font-black rounded-xl text-xs hover:bg-green-400 transition-all shadow-[0_0_20px_rgba(74,222,128,0.2)]"
          >
            ثبت اولین درخواست
          </Link>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {dashboardData.requests.map((req) => (
            <div
              key={req._id}
              className="p-4 bg-gray-950/80 border border-gray-800/80 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center gap-2.5">
                  <span className="font-bold text-sm sm:text-base text-white">{req.title}</span>
                  <span className="text-[11px] px-2.5 py-0.5 bg-gray-900 text-green-400 border border-gray-800 rounded-md font-mono">
                    {req.platform}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs text-gray-400">
                  <span>نوع: {req.requestTypeLabel || req.requestType}</span>
                  <span>•</span>
                  <span>👍 {req.votes || 1} رای جمع‌آوری شده</span>
                  <span>•</span>
                  <span>تاریخ: {new Date(req.createdAt).toLocaleDateString('fa-IR')}</span>
                </div>
                {req.description && (
                  <p className="text-gray-300 text-xs bg-gray-900/50 p-2.5 rounded-xl border border-gray-800/60 mt-1 leading-relaxed">
                    {req.description}
                  </p>
                )}
              </div>

              <div className="shrink-0 flex items-center justify-between sm:justify-end gap-2 pt-2 sm:pt-0 border-t sm:border-t-0 border-gray-800">
                {getStatusBadge(req.status)}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
