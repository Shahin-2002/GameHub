'use client';

import { useState } from 'react';
import { Send, RefreshCw, Eye, Trash2, Search, ThumbsUp, Calendar, User, Monitor } from 'lucide-react';

export default function AdminRequestsTab({
  gameRequests,
  fetchGameRequests,
  setSelectedRequestModal,
  handleUpdateRequestStatus,
  handleDeleteGameRequest,
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');

  const filteredRequests = gameRequests.filter((req) => {
    const term = searchTerm.toLowerCase().trim();
    const matchesSearch =
      !term ||
      req.title?.toLowerCase().includes(term) ||
      req.platform?.toLowerCase().includes(term) ||
      req.user?.name?.toLowerCase().includes(term) ||
      req.userName?.toLowerCase().includes(term) ||
      req.email?.toLowerCase().includes(term);

    const matchesStatus = statusFilter === 'ALL' || (req.status || 'pending') === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const getStatusBadgeStyle = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-green-500/20 text-green-400 border-green-500/40';
      case 'in-progress':
        return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/40';
      case 'rejected':
        return 'bg-red-500/20 text-red-400 border-red-500/40';
      default:
        return 'bg-gray-800 text-gray-300 border-gray-700';
    }
  };

  return (
    <div className="flex flex-col gap-4 sm:gap-6">
      {/* هدر بخش درخواست‌ها + سرچ + دکمه تازه‌سازی */}
      <div className="flex flex-col gap-3.5 bg-gray-900/40 p-4 sm:p-5 rounded-2xl sm:rounded-3xl border border-gray-800 backdrop-blur-xl">
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 sm:gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/30 flex items-center justify-center text-orange-400 shrink-0">
              <Send className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-black text-white">
                درخواست‌های بازی کاربران
              </h3>
              <p className="text-[11px] sm:text-xs text-gray-400">
                مجموع درخواست‌ها: <span className="text-orange-400 font-bold font-mono">{gameRequests.length}</span> مورد
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            {/* سرچ‌بار */}
            <div className="relative flex-1 sm:w-64">
              <Search className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                placeholder="جستجوی بازی، پلتفرم، کاربر..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-gray-950/80 border border-gray-800 rounded-xl pr-9 pl-3 py-2 text-xs text-white placeholder-gray-500 focus:border-orange-500/50 focus:outline-none transition-colors"
              />
            </div>

            <button
              onClick={fetchGameRequests}
              className="flex items-center justify-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 text-gray-300 hover:text-white rounded-xl text-xs font-bold transition-all cursor-pointer shrink-0"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>تازه‌سازی</span>
            </button>
          </div>
        </div>

        {/* فیلتر وضعیت سریع */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 pt-1 scrollbar-none text-xs border-t border-gray-800/60">
          <span className="text-gray-500 text-[11px] font-bold shrink-0 ml-1">فیلتر وضعیت:</span>
          {[
            { id: 'ALL', label: 'همه', count: gameRequests.length },
            { id: 'pending', label: 'در صف بررسی', count: gameRequests.filter((r) => (r.status || 'pending') === 'pending').length },
            { id: 'in-progress', label: 'در حال نگارش', count: gameRequests.filter((r) => r.status === 'in-progress').length },
            { id: 'completed', label: 'تکمیل شده', count: gameRequests.filter((r) => r.status === 'completed').length },
            { id: 'rejected', label: 'رد شده', count: gameRequests.filter((r) => r.status === 'rejected').length },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setStatusFilter(tab.id)}
              className={`px-3 py-1 rounded-lg text-[11px] font-bold transition-all shrink-0 cursor-pointer border ${
                statusFilter === tab.id
                  ? 'bg-orange-500/20 text-orange-400 border-orange-500/40 shadow-[0_0_10px_rgba(249,115,22,0.15)]'
                  : 'bg-gray-950 text-gray-400 border-gray-800 hover:text-white'
              }`}
            >
              {tab.label} ({tab.count})
            </button>
          ))}
        </div>
      </div>

      {/* ===================== نمای موبایل و تبلت: کارت‌های مدرن درخواست‌ها (Mobile Cards) ===================== */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:hidden gap-3.5">
        {filteredRequests.map((req) => (
          <div
            key={req._id}
            className="bg-gray-900/40 border border-gray-800 hover:border-gray-700/80 rounded-2xl p-4 flex flex-col justify-between gap-3.5 transition-all shadow-lg backdrop-blur-xl"
          >
            {/* عنوان و آرا */}
            <div className="flex items-start justify-between gap-2.5">
              <div className="overflow-hidden flex-1">
                <h4 className="font-black text-white text-sm truncate">{req.title}</h4>
                <div className="flex items-center gap-2 text-[10px] text-gray-500 mt-0.5">
                  <span className="font-mono">{new Date(req.createdAt).toLocaleDateString('fa-IR')}</span>
                  <span>•</span>
                  <span className="text-gray-400 font-bold">{req.requestTypeLabel || req.requestType || 'بررسی کامل'}</span>
                </div>
              </div>

              <span className="px-2.5 py-1 bg-green-500/10 text-green-400 border border-green-500/30 rounded-xl text-xs font-bold font-mono shrink-0 flex items-center gap-1">
                <ThumbsUp className="w-3 h-3" />
                {req.votes || 1}
              </span>
            </div>

            {/* جزئیات درخواست دهنده و پلتفرم */}
            <div className="bg-gray-950/60 p-2.5 rounded-xl border border-gray-800/80 flex flex-col gap-1.5 text-[11px]">
              <div className="flex items-center justify-between text-gray-300">
                <span className="text-gray-500 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-gray-400" />
                  کاربر:
                </span>
                <span className="font-bold text-gray-200 truncate max-w-[170px]">
                  {req.user?.name || req.userName || 'کاربر مهمان'}
                </span>
              </div>

              <div className="flex items-center justify-between text-gray-300">
                <span className="text-gray-500 flex items-center gap-1.5">
                  <Monitor className="w-3.5 h-3.5 text-gray-400" />
                  پلتفرم:
                </span>
                <span className="font-mono text-gray-200 bg-gray-900 px-2 py-0.5 rounded border border-gray-800 text-[10px]">
                  {req.platform || '-'}
                </span>
              </div>

              {req.description && (
                <div className="mt-1 pt-1.5 border-t border-gray-800/60">
                  <p className="text-gray-400 text-[11px] line-clamp-2 leading-relaxed">
                    {req.description}
                  </p>
                </div>
              )}
            </div>

            {/* تغییر وضعیت و دکمه‌ها */}
            <div className="flex flex-col gap-2 pt-1 border-t border-gray-800/80">
              <div className="flex items-center justify-between gap-2">
                <span className="text-gray-400 text-xs font-bold shrink-0">وضعیت:</span>
                <select
                  value={req.status || 'pending'}
                  onChange={(e) => handleUpdateRequestStatus(req._id, e.target.value)}
                  className={`flex-1 py-1.5 px-2 rounded-xl text-xs font-bold border outline-none cursor-pointer text-center ${getStatusBadgeStyle(
                    req.status
                  )}`}
                >
                  <option value="pending" className="bg-gray-950 text-gray-300">در صف بررسی</option>
                  <option value="in-progress" className="bg-gray-950 text-yellow-400">در حال نگارش</option>
                  <option value="completed" className="bg-gray-950 text-green-400">تکمیل و منتشر شد</option>
                  <option value="rejected" className="bg-gray-950 text-red-400">رد شده</option>
                </select>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedRequestModal(req)}
                  className="flex-1 py-2 bg-gray-800 hover:bg-gray-700 text-gray-300 hover:text-white rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 border border-gray-700"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>مشاهده جزئیات</span>
                </button>

                <button
                  onClick={() => handleDeleteGameRequest(req._id)}
                  className="p-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 rounded-xl transition-all cursor-pointer shrink-0"
                  title="حذف این درخواست"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}

        {filteredRequests.length === 0 && (
          <div className="col-span-full bg-gray-900/40 border border-gray-800 rounded-2xl p-8 text-center text-gray-500 text-xs">
            هیچ درخواستی با این مشخصات یافت نشد.
          </div>
        )}
      </div>

      {/* ===================== نمای دسکتاپ: جدول کامل درخواست‌ها (Desktop Table) ===================== */}
      <div className="hidden lg:block bg-gray-900/40 backdrop-blur-xl border border-gray-800 rounded-3xl overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-right text-xs">
            <thead className="bg-gray-950/80 text-gray-400 border-b border-gray-800">
              <tr>
                <th className="p-4">عنوان بازی</th>
                <th className="p-4">پلتفرم</th>
                <th className="p-4">نوع محتوا</th>
                <th className="p-4">کاربر</th>
                <th className="p-4 text-center">آرا</th>
                <th className="p-4">توضیحات</th>
                <th className="p-4 text-center">وضعیت</th>
                <th className="p-4 text-center">عملیات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800/60">
              {filteredRequests.map((req) => (
                <tr key={req._id} className="hover:bg-gray-800/30 transition-colors">
                  <td className="p-4">
                    <div className="font-bold text-white text-sm">{req.title}</div>
                    <span className="text-gray-500 text-[11px] font-mono">
                      {new Date(req.createdAt).toLocaleDateString('fa-IR')}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className="px-2 py-0.5 bg-gray-800 text-gray-300 rounded-md text-[11px] font-mono whitespace-nowrap border border-gray-700">
                      {req.platform || '-'}
                    </span>
                  </td>
                  <td className="p-4 text-gray-300 whitespace-nowrap">
                    {req.requestTypeLabel || req.requestType || 'بررسی کامل'}
                  </td>
                  <td className="p-4">
                    <div className="text-white font-bold">{req.user?.name || req.userName || 'کاربر مهمان'}</div>
                    {req.email && <div className="text-gray-500 text-[10px] font-mono">{req.email}</div>}
                  </td>
                  <td className="p-4 text-center">
                    <span className="px-2.5 py-1 bg-green-500/10 text-green-400 border border-green-500/30 rounded-xl font-bold font-mono">
                      👍 {req.votes || 1}
                    </span>
                  </td>
                  <td className="p-4 max-w-[200px]">
                    {req.description ? (
                      <div className="flex items-center gap-2">
                        <p className="text-gray-400 text-xs truncate flex-1" title={req.description}>
                          {req.description}
                        </p>
                        <button
                          type="button"
                          onClick={() => setSelectedRequestModal(req)}
                          className="px-2.5 py-1 bg-orange-500/10 hover:bg-orange-500/20 text-orange-400 border border-orange-500/30 rounded-lg text-[10px] font-bold shrink-0 transition-all cursor-pointer flex items-center gap-1"
                        >
                          <Eye className="w-3 h-3" />
                          <span>مشاهده</span>
                        </button>
                      </div>
                    ) : (
                      <span className="text-gray-600 text-xs">-</span>
                    )}
                  </td>
                  <td className="p-4 text-center">
                    <select
                      value={req.status || 'pending'}
                      onChange={(e) => handleUpdateRequestStatus(req._id, e.target.value)}
                      className={`p-2 rounded-xl text-xs font-bold border outline-none cursor-pointer ${getStatusBadgeStyle(
                        req.status
                      )}`}
                    >
                      <option value="pending" className="bg-gray-950 text-gray-300">در صف بررسی</option>
                      <option value="in-progress" className="bg-gray-950 text-yellow-400">در حال نگارش</option>
                      <option value="completed" className="bg-gray-950 text-green-400">تکمیل و منتشر شد</option>
                      <option value="rejected" className="bg-gray-950 text-red-400">رد شده</option>
                    </select>
                  </td>
                  <td className="p-4 text-center">
                    <button
                      onClick={() => handleDeleteGameRequest(req._id)}
                      className="p-2 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-xl transition-all cursor-pointer"
                      title="حذف این درخواست"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
              {filteredRequests.length === 0 && (
                <tr>
                  <td colSpan={8} className="text-center p-8 text-gray-500 text-xs">
                    هیچ درخواستی با این مشخصات یافت نشد.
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
