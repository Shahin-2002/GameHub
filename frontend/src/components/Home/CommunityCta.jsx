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
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-gray-900 via-gray-900 to-green-950/40 border border-gray-800 p-8 sm:p-12 text-center">
      <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-green-500/10 rounded-full blur-3xl"></div>
      <div className="relative z-10 max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-bold mb-4">
          <CheckCircle2 className="w-3.5 h-3.5" /> جامعه گیمرهای گیم‌هاب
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
            className="bg-gradient-to-r from-green-500 to-emerald-500 text-black px-7 py-3 rounded-xl font-black text-sm hover:from-green-400 hover:to-emerald-400 transition-all shadow-[0_0_25px_rgba(74,222,128,0.3)]"
          >
            ثبت‌نام رایگان
          </Link>
          <Link
            href="/login"
            className="bg-gray-800/80 hover:bg-gray-800 text-white px-7 py-3 rounded-xl font-bold text-sm border border-gray-700 transition-all"
          >
            ورود به حساب کاربری
          </Link>
        </div>
      </div>
    </div>
  );
}
