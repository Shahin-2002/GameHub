'use client';

import { Activity, Gamepad2, FolderTree, Users, Send, MessageSquare, TrendingUp } from 'lucide-react';

export default function AdminNav({
  activeTab,
  setActiveTab,
  gamesCount,
  categoriesCount,
  usersCount,
  gameRequests,
  commentsList,
}) {
  const pendingRequestsCount = (gameRequests || []).filter((r) => r.status === 'pending').length;
  const pendingCommentsCount = (commentsList || []).filter((c) => c.isAccepted === 0).length;

  const tabs = [
    {
      id: 'overview',
      label: 'داشبورد و آمار کلی',
      icon: Activity,
    },
    {
      id: 'analytics',
      label: 'آمار و ترافیک زنده',
      icon: TrendingUp,
    },
    {
      id: 'games',
      label: `مدیریت بازی‌ها (${gamesCount})`,
      icon: Gamepad2,
    },
    {
      id: 'users',
      label: `مدیریت کاربران (${usersCount})`,
      icon: Users,
    },
    {
      id: 'requests',
      label: `درخواست‌های بازی (${(gameRequests || []).length})`,
      icon: Send,
      pendingCount: pendingRequestsCount,
      pendingLabel: 'جدید',
    },
    {
      id: 'comments',
      label: `بررسی دیدگاه‌ها (${(commentsList || []).length})`,
      icon: MessageSquare,
      pendingCount: pendingCommentsCount,
      pendingLabel: 'در انتظار',
    },
  ];

  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 scrollbar-none">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;

        return (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 rounded-2xl text-xs sm:text-sm font-black transition-all cursor-pointer whitespace-nowrap shrink-0 border ${
              isActive
                ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-black border-green-400 shadow-[0_0_20px_rgba(74,222,128,0.3)]'
                : 'bg-gray-900/60 text-gray-400 hover:text-white border-gray-800'
            }`}
          >
            <Icon className="w-4 h-4 shrink-0" />
            <span>{tab.label}</span>
            {tab.pendingCount > 0 && (
              <span className="px-1.5 py-0.5 bg-yellow-500 text-black rounded-full text-[10px] font-black animate-pulse">
                {tab.pendingCount} {tab.pendingLabel}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
