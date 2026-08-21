'use client';

import { useState } from 'react';
import { RefreshCw, Ban, Trash2, CheckCircle2, Search, Mail, Phone, Shield, User } from 'lucide-react';

export default function AdminUsersTab({
  usersList,
  fetchUsers,
  handleToggleUserRole,
  handleBanUser,
  handleDeleteUser,
}) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredUsers = usersList.filter((u) => {
    const term = searchTerm.toLowerCase().trim();
    if (!term) return true;
    return (
      (u.name && u.name.toLowerCase().includes(term)) ||
      (u.username && u.username.toLowerCase().includes(term)) ||
      (u.email && u.email.toLowerCase().includes(term)) ||
      (u.phone && u.phone.includes(term))
    );
  });

  return (
    <div className="flex flex-col gap-4 sm:gap-6">
      {/* هدر بخش کاربران + نوار جستجو + دکمه تازه‌سازی */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 sm:gap-4 bg-gray-900/40 p-4 sm:p-5 rounded-2xl sm:rounded-3xl border border-gray-800 backdrop-blur-xl">
        <div className="flex items-center justify-between md:justify-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-green-500/10 border border-green-500/30 flex items-center justify-center text-green-400 shrink-0">
            <User className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm sm:text-base font-black text-white">
              مدیریت کاربران سامانه
            </h3>
            <p className="text-[11px] sm:text-xs text-gray-400">
              کل کاربران: <span className="text-green-400 font-bold font-mono">{usersList.length}</span> نفر
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
          {/* اینپوت جستجو */}
          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="جستجوی نام، ایمیل، یوزرنیم..."
              className="w-full bg-gray-950/80 border border-gray-800 rounded-xl pr-9 pl-3 py-2 text-xs text-white placeholder-gray-500 focus:border-green-500/50 focus:outline-none transition-colors"
            />
          </div>

          <button
            onClick={fetchUsers}
            className="flex items-center justify-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 text-gray-300 hover:text-white rounded-xl text-xs font-bold transition-all cursor-pointer shrink-0"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>تازه‌سازی</span>
          </button>
        </div>
      </div>

      {/* ===================== نمای موبایل و تبلت کوچک: کارت‌های بهینه‌سازی‌شده (Card View) ===================== */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 lg:hidden">
        {filteredUsers.map((u) => (
          <div
            key={u._id}
            className={`p-4 rounded-2xl border transition-all flex flex-col justify-between gap-3.5 ${
              u.isBanned
                ? 'bg-red-950/20 border-red-500/30 shadow-[0_0_20px_rgba(239,68,68,0.08)]'
                : 'bg-gray-900/40 border-gray-800 hover:border-gray-700'
            }`}
          >
            {/* اطلاعات پروفایل و نشان وضعیت */}
            <div className="flex items-start justify-between gap-2.5">
              <div className="flex items-center gap-3 overflow-hidden">
                <div
                  className={`w-11 h-11 rounded-2xl border flex items-center justify-center font-black text-sm shrink-0 ${
                    u.isBanned
                      ? 'bg-red-500/20 border-red-500/40 text-red-400'
                      : u.role === 'ADMIN'
                      ? 'bg-yellow-500/15 border-yellow-500/30 text-yellow-400'
                      : 'bg-green-500/10 border-green-500/30 text-green-400'
                  }`}
                >
                  {u.name ? u.name[0] : 'U'}
                </div>
                <div className="overflow-hidden">
                  <div className="flex items-center gap-1.5">
                    <span className="font-black text-white text-xs sm:text-sm block truncate">
                      {u.name || 'بدون نام'}
                    </span>
                  </div>
                  <span className="text-gray-400 text-[11px] font-mono truncate block">
                    @{u.username}
                  </span>
                </div>
              </div>

              {/* نشان‌ها */}
              <div className="flex flex-col items-end gap-1.5 shrink-0">
                <span
                  className={`px-2 py-0.5 rounded-lg text-[10px] font-bold ${
                    u.role === 'ADMIN'
                      ? 'bg-yellow-500/15 text-yellow-400 border border-yellow-500/30'
                      : 'bg-gray-800 text-gray-400 border border-gray-700'
                  }`}
                >
                  {u.role === 'ADMIN' ? 'مدیر' : 'کاربر عادی'}
                </span>
                {u.isBanned ? (
                  <span className="px-2 py-0.5 bg-red-500/20 text-red-400 border border-red-500/40 rounded-lg text-[10px] font-bold flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-ping"></span>
                    مسدود
                  </span>
                ) : (
                  <span className="px-2 py-0.5 bg-green-500/15 text-green-400 border border-green-500/30 rounded-lg text-[10px] font-bold">
                    فعال
                  </span>
                )}
              </div>
            </div>

            {/* جزئیات تماس */}
            <div className="bg-gray-950/60 p-2.5 rounded-xl border border-gray-800/80 flex flex-col gap-1.5 text-[11px]">
              <div className="flex items-center justify-between text-gray-300">
                <span className="text-gray-500 flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-gray-400" />
                  ایمیل:
                </span>
                <span className="font-mono truncate max-w-[180px] text-gray-200" title={u.email}>
                  {u.email || '-'}
                </span>
              </div>
              <div className="flex items-center justify-between text-gray-300">
                <span className="text-gray-500 flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-gray-400" />
                  موبایل:
                </span>
                <span className="font-mono text-gray-200">{u.phone || '-'}</span>
              </div>
            </div>

            {/* دکمه‌های عملیات */}
            <div className="flex items-center gap-2 pt-1 border-t border-gray-800/80">
              <button
                onClick={() => handleToggleUserRole(u._id, u.role)}
                disabled={u.isBanned}
                className="flex-1 py-2 bg-gray-800 hover:bg-gray-700 text-green-400 rounded-xl text-[11px] font-bold transition-all cursor-pointer border border-gray-700/80 text-center disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-1.5"
              >
                <Shield className="w-3.5 h-3.5" />
                <span>{u.role === 'ADMIN' ? 'تبدیل به کاربر' : 'ارتقا به مدیر'}</span>
              </button>

              {u.role !== 'ADMIN' && (
                <button
                  onClick={() => handleBanUser(u._id, u.name || u.username)}
                  className={`px-3 py-2 rounded-xl text-[11px] font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 border shrink-0 ${
                    u.isBanned
                      ? 'bg-green-500/20 hover:bg-green-500/30 text-green-400 border-green-500/40 shadow-[0_0_12px_rgba(74,222,128,0.15)]'
                      : 'bg-red-500/10 hover:bg-red-500/20 text-red-400 border-red-500/30'
                  }`}
                  title={u.isBanned ? 'آن‌بن کردن کاربر' : 'بن کردن کاربر'}
                >
                  {u.isBanned ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>آن‌بن</span>
                    </>
                  ) : (
                    <>
                      <Ban className="w-3.5 h-3.5" />
                      <span>بن</span>
                    </>
                  )}
                </button>
              )}

              {handleDeleteUser && (
                <button
                  onClick={() => handleDeleteUser(u._id)}
                  className="p-2 text-red-400 hover:text-red-300 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 rounded-xl transition-all cursor-pointer shrink-0"
                  title="حذف کاربر"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        ))}

        {filteredUsers.length === 0 && (
          <div className="col-span-full bg-gray-900/40 border border-gray-800 rounded-2xl p-8 text-center text-gray-500 text-xs">
            هیچ کاربری با این مشخصات یافت نشد.
          </div>
        )}
      </div>

      {/* ===================== نمای دسکتاپ: جدول کامل و ریسپانسیو (Table View) ===================== */}
      <div className="hidden lg:block bg-gray-900/40 backdrop-blur-xl border border-gray-800 rounded-3xl overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-right text-xs">
            <thead className="bg-gray-950/80 text-gray-400 border-b border-gray-800">
              <tr>
                <th className="p-4">کاربر</th>
                <th className="p-4">ایمیل</th>
                <th className="p-4">شماره موبایل</th>
                <th className="p-4">نقش</th>
                <th className="p-4 text-center">وضعیت حساب</th>
                <th className="p-4 text-center">تغییر نقش</th>
                <th className="p-4 text-center">مسدودسازی / رفع</th>
                {handleDeleteUser && <th className="p-4 text-center">حذف</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800/60">
              {filteredUsers.map((u) => (
                <tr
                  key={u._id}
                  className={`hover:bg-gray-800/30 transition-colors ${
                    u.isBanned ? 'bg-red-950/20' : ''
                  }`}
                >
                  {/* اطلاعات کاربر */}
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-9 h-9 rounded-xl border flex items-center justify-center font-black shrink-0 ${
                          u.isBanned
                            ? 'bg-red-500/20 border-red-500/40 text-red-400'
                            : u.role === 'ADMIN'
                            ? 'bg-yellow-500/15 border-yellow-500/30 text-yellow-400'
                            : 'bg-green-500/10 border-green-500/20 text-green-400'
                        }`}
                      >
                        {u.name ? u.name[0] : 'U'}
                      </div>
                      <div className="overflow-hidden">
                        <div className="flex items-center gap-1.5">
                          <span className="font-bold text-white block truncate">
                            {u.name || 'بدون نام'}
                          </span>
                          {u.isBanned && (
                            <span className="px-1.5 py-0.5 bg-red-500/20 text-red-400 border border-red-500/40 rounded text-[9px] font-bold">
                              مسدود
                            </span>
                          )}
                        </div>
                        <span className="text-gray-500 text-[10px] font-mono truncate block">
                          @{u.username}
                        </span>
                      </div>
                    </div>
                  </td>

                  {/* ایمیل */}
                  <td className="p-4 text-gray-300 font-mono text-[11px] truncate max-w-[200px]">
                    {u.email || '-'}
                  </td>

                  {/* موبایل */}
                  <td className="p-4 text-gray-400 font-mono">{u.phone || '-'}</td>

                  {/* نقش */}
                  <td className="p-4">
                    <span
                      className={`px-2.5 py-1 rounded-lg text-[10px] font-bold ${
                        u.role === 'ADMIN'
                          ? 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/30'
                          : 'bg-gray-800 text-gray-400'
                      }`}
                    >
                      {u.role === 'ADMIN' ? 'مدیر (ADMIN)' : 'کاربر عادی'}
                    </span>
                  </td>

                  {/* وضعیت */}
                  <td className="p-4 text-center">
                    {u.isBanned ? (
                      <span className="px-2.5 py-1 bg-red-500/15 text-red-400 border border-red-500/30 rounded-lg text-[10px] font-bold">
                        مسدود شده
                      </span>
                    ) : (
                      <span className="px-2.5 py-1 bg-green-500/15 text-green-400 border border-green-500/30 rounded-lg text-[10px] font-bold">
                        فعال
                      </span>
                    )}
                  </td>

                  {/* تغییر نقش */}
                  <td className="p-4 text-center">
                    <button
                      onClick={() => handleToggleUserRole(u._id, u.role)}
                      disabled={u.isBanned}
                      className="px-3 py-1.5 bg-gray-800 hover:bg-gray-700 text-green-400 rounded-lg text-[11px] font-bold transition-all cursor-pointer border border-gray-700 whitespace-nowrap disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      {u.role === 'ADMIN' ? 'تبدیل به کاربر' : 'ارتقا به مدیر'}
                    </button>
                  </td>

                  {/* بن / آن‌بن */}
                  <td className="p-4 text-center">
                    {u.role === 'ADMIN' ? (
                      <span className="text-gray-600 text-xs">-</span>
                    ) : (
                      <button
                        onClick={() => handleBanUser(u._id, u.name || u.username)}
                        className={`px-3 py-1.5 rounded-lg text-[11px] font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 mx-auto border ${
                          u.isBanned
                            ? 'bg-green-500/15 hover:bg-green-500/25 text-green-400 border-green-500/30 shadow-[0_0_10px_rgba(74,222,128,0.15)]'
                            : 'bg-red-500/10 hover:bg-red-500/20 text-red-400 border-red-500/30'
                        }`}
                        title={u.isBanned ? 'رفع مسدودیت کاربر (آن‌بن)' : 'مسدود کردن کاربر (بن)'}
                      >
                        {u.isBanned ? (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>آن‌بن کردن</span>
                          </>
                        ) : (
                          <>
                            <Ban className="w-3.5 h-3.5" />
                            <span>بن کردن</span>
                          </>
                        )}
                      </button>
                    )}
                  </td>

                  {/* حذف اختیاری */}
                  {handleDeleteUser && (
                    <td className="p-4 text-center">
                      <button
                        onClick={() => handleDeleteUser(u._id)}
                        className="p-1.5 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-all cursor-pointer"
                        title="حذف کاربر"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  )}
                </tr>
              ))}

              {filteredUsers.length === 0 && (
                <tr>
                  <td
                    colSpan={handleDeleteUser ? 8 : 7}
                    className="text-center p-8 text-gray-500 text-xs"
                  >
                    هیچ کاربری با این مشخصات یافت نشد.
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
