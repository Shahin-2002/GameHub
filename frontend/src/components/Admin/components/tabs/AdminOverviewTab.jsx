'use client';

import { Gamepad2, Users, FolderTree, Send, Shield, Plus } from 'lucide-react';

export default function AdminOverviewTab({
  games,
  usersList,
  gameRequests,
  setActiveTab,
  handleOpenCreateModal,
}) {
  const pendingRequestsCount = gameRequests.filter((r) => r.status === 'pending').length;

  return (
    <div className="flex flex-col gap-6 sm:gap-8">
      {/* کارت‌های آماری سرفصل (۴ گانه) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
        {/* ۱. بازی‌ها */}
        <div className="bg-gray-900/40 backdrop-blur-xl border border-gray-800 rounded-2xl sm:rounded-3xl p-4 sm:p-5 relative overflow-hidden group hover:border-green-500/40 transition-all">
          <div className="absolute top-0 right-0 w-20 h-20 bg-green-500/10 rounded-full blur-2xl group-hover:bg-green-500/20 transition-all"></div>
          <div className="flex items-center justify-between mb-3">
            <span className="text-gray-400 text-xs font-bold">تعداد کل بازی‌ها</span>
            <div className="w-9 h-9 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-400 shrink-0">
              <Gamepad2 className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-white mb-1 font-mono">{games.length}</div>
          <p className="text-[11px] text-green-400 font-bold">عناوین منتشر شده در کاتالوگ</p>
        </div>

        {/* ۲. کاربران */}
        <div className="bg-gray-900/40 backdrop-blur-xl border border-gray-800 rounded-2xl sm:rounded-3xl p-4 sm:p-5 relative overflow-hidden group hover:border-emerald-500/40 transition-all">
          <div className="absolute top-0 right-0 w-20 h-20 bg-emerald-500/10 rounded-full blur-2xl group-hover:bg-emerald-500/20 transition-all"></div>
          <div className="flex items-center justify-between mb-3">
            <span className="text-gray-400 text-xs font-bold">کل کاربران ثبت‌نامی</span>
            <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-white mb-1 font-mono">{usersList.length}</div>
          <p className="text-[11px] text-emerald-400 font-bold">حساب‌های کاربری فعال</p>
        </div>

        {/* ۳. درخواست‌های بازی */}
        <div className="bg-gray-900/40 backdrop-blur-xl border border-gray-800 rounded-2xl sm:rounded-3xl p-4 sm:p-5 relative overflow-hidden group hover:border-orange-500/40 transition-all">
          <div className="absolute top-0 right-0 w-20 h-20 bg-orange-500/10 rounded-full blur-2xl group-hover:bg-orange-500/20 transition-all"></div>
          <div className="flex items-center justify-between mb-3">
            <span className="text-gray-400 text-xs font-bold">درخواست‌های کاربران</span>
            <div className="w-9 h-9 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400 shrink-0">
              <Send className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-white mb-1 font-mono">{gameRequests.length}</div>
          <p className="text-[11px] text-orange-400 font-bold">
            {pendingRequestsCount > 0 ? `${pendingRequestsCount} مورد در انتظار بررسی` : 'همه بررسی شدند'}
          </p>
        </div>

        {/* ۴. مدیران */}
        <div className="bg-gray-900/40 backdrop-blur-xl border border-gray-800 rounded-2xl sm:rounded-3xl p-4 sm:p-5 relative overflow-hidden group hover:border-yellow-500/40 transition-all">
          <div className="absolute top-0 right-0 w-20 h-20 bg-yellow-500/10 rounded-full blur-2xl group-hover:bg-yellow-500/20 transition-all"></div>
          <div className="flex items-center justify-between mb-3">
            <span className="text-gray-400 text-xs font-bold">مدیران فعال سایت</span>
            <div className="w-9 h-9 rounded-xl bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center text-yellow-400 shrink-0">
              <Shield className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-white mb-1 font-mono">
            {usersList.filter((u) => u.role === 'ADMIN').length}
          </div>
          <p className="text-[11px] text-yellow-400 font-bold">با دسترسی سطح ادمین</p>
        </div>
      </div>

      {/* بخش دسترسی سریع و اکشن‌ها (۳ گانه) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
        <div className="bg-gray-900/40 backdrop-blur-xl border border-gray-800 rounded-2xl sm:rounded-3xl p-5 sm:p-6 flex flex-col justify-between">
          <div>
            <div className="w-10 h-10 rounded-xl bg-green-500/10 text-green-400 flex items-center justify-center mb-3">
              <Plus className="w-5 h-5" />
            </div>
            <h3 className="text-base sm:text-lg font-bold text-white mb-1">افزودن بازی جدید</h3>
            <p className="text-gray-400 text-xs leading-relaxed">
              ثبت نقد تخصصی، ژانرهای چندگانه، مشخصات سخت‌افزاری و کاور
            </p>
          </div>
          <button
            onClick={handleOpenCreateModal}
            className="mt-4 w-full py-2.5 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-400 hover:to-emerald-400 text-black font-black rounded-xl text-xs transition-all cursor-pointer shadow-[0_0_20px_rgba(74,222,128,0.25)] hover:scale-[1.02]"
          >
            افزودن بازی جدید
          </button>
        </div>

        <div className="bg-gray-900/40 backdrop-blur-xl border border-gray-800 rounded-2xl sm:rounded-3xl p-5 sm:p-6 flex flex-col justify-between">
          <div>
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center mb-3">
              <Users className="w-5 h-5" />
            </div>
            <h3 className="text-base sm:text-lg font-bold text-white mb-1">مدیریت کاربران</h3>
            <p className="text-gray-400 text-xs leading-relaxed">
              بررسی کاربران ثبت‌نامی، انتصاب ادمین و مسدودسازی (بن/آن‌بن)
            </p>
          </div>
          <button
            onClick={() => setActiveTab('users')}
            className="mt-4 w-full py-2.5 bg-gray-800 hover:bg-gray-700 text-white font-bold rounded-xl text-xs transition-all cursor-pointer border border-gray-700"
          >
            مشاهده لیست کاربران
          </button>
        </div>

        <div className="bg-gray-900/40 backdrop-blur-xl border border-gray-800 rounded-2xl sm:rounded-3xl p-5 sm:p-6 flex flex-col justify-between">
          <div>
            <div className="w-10 h-10 rounded-xl bg-orange-500/10 text-orange-400 flex items-center justify-center mb-3">
              <Send className="w-5 h-5" />
            </div>
            <h3 className="text-base sm:text-lg font-bold text-white mb-1">درخواست‌های کاربران</h3>
            <p className="text-gray-400 text-xs leading-relaxed">
              بررسی درخواست بازی‌های جدید و تغییر وضعیت آن‌ها
            </p>
          </div>
          <button
            onClick={() => setActiveTab('requests')}
            className="mt-4 w-full py-2.5 bg-orange-500 hover:bg-orange-400 text-black font-bold rounded-xl text-xs transition-all cursor-pointer shadow-[0_0_20px_rgba(249,115,22,0.2)]"
          >
            بررسی درخواست‌ها ({gameRequests.length})
          </button>
        </div>
      </div>
    </div>
  );
}
