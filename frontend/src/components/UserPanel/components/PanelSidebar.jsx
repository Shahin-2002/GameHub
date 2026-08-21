'use client';

import {
  Gamepad2,
  Bookmark,
  Send,
  MessageSquare,
  Settings,
  Sparkles,
  Edit3,
  Flame,
} from 'lucide-react';
import Link from 'next/link';

export default function PanelSidebar({ activeTab, setActiveTab, stats }) {
  const navItems = [
    {
      id: 'overview',
      label: 'نمای کلی داشبورد',
      icon: Gamepad2,
      endIcon: Sparkles,
    },
    {
      id: 'bookmarks',
      label: 'نشان‌شده‌ها',
      icon: Bookmark,
      badge: stats.totalBookmarks,
    },
    {
      id: 'requests',
      label: 'درخواست‌های من',
      icon: Send,
      badge: stats.totalRequests,
    },
    {
      id: 'comments',
      label: 'دیدگاه‌ها و نظرات',
      icon: MessageSquare,
      badge: stats.totalComments,
    },
    {
      id: 'settings',
      label: 'ویرایش مشخصات و امنیت',
      icon: Settings,
      endIcon: Edit3,
      fullWidth: true,
    },
  ];

  return (
    <div className="lg:col-span-4 flex flex-col gap-2.5 sm:gap-3 bg-gray-900/40 backdrop-blur-xl border border-gray-800 rounded-2xl sm:rounded-3xl p-3 sm:p-5">
      <span className="text-xs font-bold text-gray-400 px-2 sm:px-3 pt-1 pb-1 sm:pb-2">
        بخش‌های پنل کاربری
      </span>

      {/* منوی تب‌ها */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const EndIcon = item.endIcon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center justify-between p-3 sm:p-3.5 rounded-xl sm:rounded-2xl font-bold text-xs sm:text-sm transition-all cursor-pointer border ${
                item.fullWidth ? 'col-span-1 sm:col-span-2 lg:col-span-1' : ''
              } ${
                isActive
                  ? 'bg-green-500/20 text-green-400 border-green-500/50 shadow-[0_0_20px_rgba(74,222,128,0.15)]'
                  : 'bg-gray-950/60 text-gray-400 border-gray-800/80 hover:text-white hover:border-gray-700'
              }`}
            >
              <div className="flex items-center gap-2.5 sm:gap-3">
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </div>

              {item.badge !== undefined && (
                <span className="px-2 py-0.5 bg-gray-900 text-gray-400 rounded-md text-[11px] font-mono font-bold">
                  {item.badge}
                </span>
              )}

              {EndIcon && (
                <EndIcon className="w-4 h-4 shrink-0 hidden sm:block lg:block" />
              )}
            </button>
          );
        })}
      </div>

      {/* کارت دسترسی سریع به ثبت درخواست */}
      <div className="mt-3 sm:mt-4 p-3.5 sm:p-4 bg-gradient-to-br from-green-500/10 to-transparent border border-green-500/20 rounded-2xl">
        <div className="flex items-center gap-2 text-green-400 text-xs font-bold mb-1.5">
          <Flame className="w-4 h-4 shrink-0" />
          <span>درخواست بازی جدید</span>
        </div>
        <p className="text-gray-400 text-[11px] leading-relaxed mb-3">
          بازی مورد علاقه‌ات هنوز نقد نشده؟ درخواستی ثبت کن تا بررسی بشه.
        </p>
        <Link
          href="/request-game"
          className="block text-center py-2 bg-green-500 hover:bg-green-400 text-black font-black rounded-xl text-xs transition-all shadow-[0_0_15px_rgba(74,222,128,0.2)]"
        >
          ثبت درخواست جدید
        </Link>
      </div>
    </div>
  );
}
