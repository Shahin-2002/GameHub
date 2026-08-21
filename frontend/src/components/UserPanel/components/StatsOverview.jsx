'use client';

import { Bookmark, Send, MessageSquare, ExternalLink } from 'lucide-react';

export default function StatsOverview({ stats, onSelectTab, isDark }) {
  return (
    <div className={`grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mt-6 sm:mt-8 pt-5 sm:pt-6 border-t ${isDark ? 'border-slate-800' : 'border-slate-200'}`}>
      {/* علاقه‌مندی‌ها */}
      <div
        onClick={() => onSelectTab('bookmarks')}
        className={`p-3.5 sm:p-4 rounded-2xl transition-all cursor-pointer flex items-center justify-between group border ${
          isDark 
            ? 'bg-slate-950/60 hover:bg-slate-900/80 border-slate-800 hover:border-pink-500/40' 
            : 'bg-slate-50 hover:bg-white border-slate-200 hover:border-pink-300 shadow-sm'
        }`}
      >
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-pink-500/10 border border-pink-500/30 flex items-center justify-center text-pink-500 group-hover:scale-110 transition-transform shrink-0">
            <Bookmark className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
          <div>
            <span className={`text-[11px] sm:text-xs block ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>بازی‌های نشان شده</span>
            <span className={`text-base sm:text-lg font-black font-mono ${isDark ? 'text-white' : 'text-slate-900'}`}>{stats.totalBookmarks} بازی</span>
          </div>
        </div>
        <ExternalLink className={`w-4 h-4 transition-colors shrink-0 ${isDark ? 'text-slate-600 group-hover:text-pink-400' : 'text-slate-400 group-hover:text-pink-600'}`} />
      </div>

      {/* درخواست‌های بازی */}
      <div
        onClick={() => onSelectTab('requests')}
        className={`p-3.5 sm:p-4 rounded-2xl transition-all cursor-pointer flex items-center justify-between group border ${
          isDark 
            ? 'bg-slate-950/60 hover:bg-slate-900/80 border-slate-800 hover:border-green-500/40' 
            : 'bg-slate-50 hover:bg-white border-slate-200 hover:border-emerald-300 shadow-sm'
        }`}
      >
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-green-500/10 border border-green-500/30 flex items-center justify-center text-green-500 group-hover:scale-110 transition-transform shrink-0">
            <Send className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
          <div>
            <span className={`text-[11px] sm:text-xs block ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>درخواست‌های ثبت شده</span>
            <span className={`text-base sm:text-lg font-black font-mono ${isDark ? 'text-white' : 'text-slate-900'}`}>{stats.totalRequests} درخواست</span>
          </div>
        </div>
        <ExternalLink className={`w-4 h-4 transition-colors shrink-0 ${isDark ? 'text-slate-600 group-hover:text-green-400' : 'text-slate-400 group-hover:text-green-600'}`} />
      </div>

      {/* نظرات و نقدها */}
      <div
        onClick={() => onSelectTab('comments')}
        className={`p-3.5 sm:p-4 rounded-2xl transition-all cursor-pointer flex items-center justify-between group border ${
          isDark 
            ? 'bg-slate-950/60 hover:bg-slate-900/80 border-slate-800 hover:border-yellow-500/40' 
            : 'bg-slate-50 hover:bg-white border-slate-200 hover:border-amber-300 shadow-sm'
        }`}
      >
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-yellow-500/10 border border-yellow-500/30 flex items-center justify-center text-amber-500 group-hover:scale-110 transition-transform shrink-0">
            <MessageSquare className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
          <div>
            <span className={`text-[11px] sm:text-xs block ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>دیدگاه‌ها و نظرات</span>
            <span className={`text-base sm:text-lg font-black font-mono ${isDark ? 'text-white' : 'text-slate-900'}`}>{stats.totalComments} دیدگاه</span>
          </div>
        </div>
        <ExternalLink className={`w-4 h-4 transition-colors shrink-0 ${isDark ? 'text-slate-600 group-hover:text-amber-400' : 'text-slate-400 group-hover:text-amber-600'}`} />
      </div>
    </div>
  );
}
