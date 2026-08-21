'use client';

import { Settings, User, Mail, Phone, Lock, CheckCircle2, Loader2 } from 'lucide-react';

export default function SettingsTab({
  formData,
  setFormData,
  handleUpdateProfile,
  isUpdatingProfile,
  avatarOptions,
}) {
  return (
    <div className="bg-gray-900/40 backdrop-blur-xl border border-gray-800 rounded-2xl sm:rounded-3xl p-4 sm:p-8">
      <div className="flex items-center gap-2.5 sm:gap-3 mb-6 pb-4 border-b border-gray-800">
        <Settings className="w-5 h-5 sm:w-6 sm:h-6 text-green-400 shrink-0" />
        <h2 className="text-base sm:text-xl font-black text-white">
          ویرایش اطلاعات پروفایل و امنیت
        </h2>
      </div>

      <form onSubmit={handleUpdateProfile} className="flex flex-col gap-5 sm:gap-6">
        {/* انتخاب آواتار */}
        <div>
          <label className="block text-xs sm:text-sm font-bold text-gray-300 mb-3">
            انتخاب آیکون آواتار کاربری:
          </label>
          <div className="flex flex-wrap gap-2 sm:gap-2.5">
            {avatarOptions.map((emoji) => (
              <button
                key={emoji}
                type="button"
                onClick={() => setFormData({ ...formData, avatar: emoji })}
                className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl text-xl sm:text-2xl flex items-center justify-center transition-all cursor-pointer border ${
                  formData.avatar === emoji
                    ? 'bg-green-500/20 border-green-500 shadow-[0_0_15px_rgba(74,222,128,0.3)] scale-110'
                    : 'bg-gray-950 border-gray-800 hover:border-gray-700 hover:scale-105'
                }`}
              >
                {emoji}
              </button>
            ))}
          </div>
        </div>

        {/* نام نمایشی و نام کاربری */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
          <div>
            <label className="block text-xs sm:text-sm font-bold text-gray-300 mb-2">
              نام و نام خانوادگی
            </label>
            <div className="relative">
              <User className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-gray-950 text-white pr-11 pl-4 py-2.5 sm:py-3 rounded-xl border border-gray-800 focus:border-green-500 focus:outline-none text-xs sm:text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs sm:text-sm font-bold text-gray-300 mb-2">
              نام کاربری (Username)
            </label>
            <div className="relative">
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 font-bold">@</span>
              <input
                type="text"
                required
                value={formData.username}
                onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                className="w-full bg-gray-950 text-white pr-10 pl-4 py-2.5 sm:py-3 rounded-xl border border-gray-800 focus:border-green-500 focus:outline-none text-xs sm:text-sm font-mono"
              />
            </div>
          </div>
        </div>

        {/* ایمیل و تلفن */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
          <div>
            <label className="block text-xs sm:text-sm font-bold text-gray-300 mb-2">
              آدرس ایمیل
            </label>
            <div className="relative">
              <Mail className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full bg-gray-950 text-white pr-11 pl-4 py-2.5 sm:py-3 rounded-xl border border-gray-800 focus:border-green-500 focus:outline-none text-xs sm:text-sm font-mono"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs sm:text-sm font-bold text-gray-300 mb-2">
              شماره موبایل
            </label>
            <div className="relative">
              <Phone className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                type="text"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full bg-gray-950 text-white pr-11 pl-4 py-2.5 sm:py-3 rounded-xl border border-gray-800 focus:border-green-500 focus:outline-none text-xs sm:text-sm font-mono"
              />
            </div>
          </div>
        </div>

        {/* تغییر رمز عبور اختیاری */}
        <div className="pt-4 border-t border-gray-800">
          <span className="text-xs font-bold text-green-400 block mb-3">
            تغییر رمز عبور (در صورت عدم نیاز خالی بگذارید):
          </span>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-400 mb-1.5">
                رمز عبور جدید
              </label>
              <div className="relative">
                <Lock className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <input
                  type="password"
                  placeholder="حداقل ۶ کاراکتر"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="w-full bg-gray-950 text-white pr-11 pl-4 py-2.5 sm:py-3 rounded-xl border border-gray-800 focus:border-green-500 focus:outline-none text-xs sm:text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-400 mb-1.5">
                تکرار رمز عبور جدید
              </label>
              <div className="relative">
                <Lock className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <input
                  type="password"
                  placeholder="تکرار دقیق رمز جدید"
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  className="w-full bg-gray-950 text-white pr-11 pl-4 py-2.5 sm:py-3 rounded-xl border border-gray-800 focus:border-green-500 focus:outline-none text-xs sm:text-sm"
                />
              </div>
            </div>
          </div>
        </div>

        {/* دکمه ذخیره */}
        <button
          type="submit"
          disabled={isUpdatingProfile}
          className="mt-2 w-full sm:w-auto px-8 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-black font-black rounded-xl text-xs sm:text-sm hover:from-green-400 hover:to-emerald-400 transition-all duration-300 shadow-[0_0_30px_rgba(74,222,128,0.3)] cursor-pointer disabled:opacity-60 flex items-center justify-center gap-2"
        >
          {isUpdatingProfile ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>در حال ذخیره‌سازی...</span>
            </>
          ) : (
            <>
              <CheckCircle2 className="w-4 h-4" />
              <span>ذخیره تغییرات پروفایل</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}
