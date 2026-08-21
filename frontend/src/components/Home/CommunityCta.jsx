'use client';

import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export default function CommunityCta() {
  const { isLoggedIn, user } = useAuth();

  // اگر کاربر لاگین بود، این بخش نمایش داده نمی‌شود
  if (isLoggedIn && user) {
    return null;
  }

  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 via-slate-900/90 to-blue-950/40 border border-slate-800 p-8 sm:p-12 text-center shadow-2xl backdrop-blur-xl">
      <div className="absolute -right-10 -bottom-10 w-72 h-72 bg-blue-500/15 rounded-full blur-3xl"></div>
      <div className="absolute -left-10 -top-10 w-60 h-60 bg-rose-500/15 rounded-full blur-3xl"></div>
      <div className="relative z-10 max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gradient-to-r from-blue-500/10 via-emerald-500/10 to-rose-500/10 border border-blue-500/25 text-blue-400 text-xs font-bold mb-4 backdrop-blur-md">
          <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" /> جامعه گیمرهای گیم‌هاب
        </div>
        <h2 className="text-2xl sm:text-4xl font-black text-white mb-4 leading-snug">
          نظرات و نقدهای خود را با هزاران گیمر دیگر به اشتراک بگذارید
        </h2>
        <p className="text-gray-400 text-sm sm:text-base mb-8">
          با ایجاد حساب کاربری می‌توانید به بازی‌ها امتیاز دهید، دیدگاه خود را بنویسید و در بحث‌های تخصصی شرکت کنید.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/register"
            className="bg-gradient-to-r from-rose-500 via-purple-600 to-blue-600 text-white px-7 py-3 rounded-xl font-black text-sm hover:from-rose-400 hover:via-purple-500 hover:to-blue-500 transition-all shadow-[0_0_25px_rgba(244,63,94,0.35)]"
          >
            ثبت‌نام رایگان
          </Link>
          <Link
            href="/login"
            className="bg-gray-800/80 hover:bg-gray-800 text-white px-7 py-3 rounded-xl font-bold text-sm border border-gray-700 hover:border-blue-500/50 transition-all"
          >
            ورود به حساب کاربری
          </Link>
        </div>
      </div>
    </div>
  );
}
