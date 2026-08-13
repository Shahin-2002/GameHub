'use client';

import { useState } from 'react';
import { User, Mail, Lock, Check, Gamepad2, Sparkles } from 'lucide-react';
import Link from 'next/link';

export default function RegisterForm() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const submitHandler = (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setErrorMessage('رمز عبور و تکرار آن مطابقت ندارند!');
      return;
    }
    setErrorMessage('');
    console.log({ username, email, password });
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-black p-4 relative overflow-hidden"
      dir="rtl"
    >
      {/* دکوراسیون پس‌زمینه نئونی */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-96 h-96 bg-green-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div
          className="absolute bottom-20 left-20 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: '1s' }}
        ></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-green-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 w-full max-w-md my-12">
        {/* لوگو */}
        <Link href="/" className="flex items-center justify-center gap-3 mb-8 group cursor-pointer">
          <div className="relative">
            <div className="absolute inset-0 bg-green-400/30 blur-xl rounded-full animate-pulse"></div>
            <Gamepad2 className="w-12 h-12 text-green-400 relative z-10 group-hover:rotate-12 transition-transform duration-300" />
          </div>
          <span className="text-4xl font-black text-white">گیم‌هاب</span>
        </Link>

        <div className="bg-black/60 backdrop-blur-xl border border-green-500/20 rounded-3xl shadow-[0_0_50px_rgba(74,222,128,0.15)] p-7 sm:p-9 flex flex-col gap-5">
          <div className="text-center mb-2">
            <h2 className="text-2xl sm:text-3xl font-black text-white mb-2">عضویت در گیم‌هاب</h2>
            <p className="text-gray-400 text-sm">به بزرگ‌ترین جامعه گیمرهای ایرانی بپیوندید</p>
          </div>

          {errorMessage && (
            <div className="bg-red-500/10 border border-red-500/30 text-red-400 text-xs px-4 py-2.5 rounded-xl text-center">
              {errorMessage}
            </div>
          )}

          <form onSubmit={submitHandler} className="flex flex-col gap-4">
            {/* نام کاربری */}
            <div className="relative group">
              <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-green-400 transition-colors">
                <User className="w-5 h-5" />
              </div>
              <input
                type="text"
                placeholder="نام کاربری (انگلیسی یا فارسی)"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-gray-900/60 text-white px-12 py-3.5 rounded-xl border border-gray-800 focus:outline-none focus:border-green-500/60 focus:ring-2 focus:ring-green-500/20 placeholder-gray-500 text-sm transition-all duration-300"
                required
              />
            </div>

            {/* ایمیل */}
            <div className="relative group">
              <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-green-400 transition-colors">
                <Mail className="w-5 h-5" />
              </div>
              <input
                type="email"
                placeholder="ایمیل شما"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-gray-900/60 text-white px-12 py-3.5 rounded-xl border border-gray-800 focus:outline-none focus:border-green-500/60 focus:ring-2 focus:ring-green-500/20 placeholder-gray-500 text-sm transition-all duration-300"
                required
              />
            </div>

            {/* رمز عبور */}
            <div className="relative group">
              <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-green-400 transition-colors">
                <Lock className="w-5 h-5" />
              </div>
              <input
                type="password"
                placeholder="رمز عبور (حداقل ۸ کاراکتر)"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-gray-900/60 text-white px-12 py-3.5 rounded-xl border border-gray-800 focus:outline-none focus:border-green-500/60 focus:ring-2 focus:ring-green-500/20 placeholder-gray-500 text-sm transition-all duration-300"
                required
              />
            </div>

            {/* تکرار رمز عبور */}
            <div className="relative group">
              <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-green-400 transition-colors">
                <Check className="w-5 h-5" />
              </div>
              <input
                type="password"
                placeholder="تکرار رمز عبور"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full bg-gray-900/60 text-white px-12 py-3.5 rounded-xl border border-gray-800 focus:outline-none focus:border-green-500/60 focus:ring-2 focus:ring-green-500/20 placeholder-gray-500 text-sm transition-all duration-300"
                required
              />
            </div>

            {/* دکمه ثبت‌نام */}
            <button
              type="submit"
              className="relative mt-3 w-full bg-gradient-to-r cursor-pointer from-green-500 to-emerald-500 text-black py-3.5 sm:py-4 rounded-xl font-black text-base sm:text-lg hover:from-green-400 hover:to-emerald-400 transition-all duration-300 shadow-[0_0_30px_rgba(74,222,128,0.3)] hover:shadow-[0_0_40px_rgba(74,222,128,0.5)] active:scale-[0.98]"
            >
              <div className="relative flex items-center justify-center gap-2">
                <Sparkles className="w-5 h-5" />
                <span>ثبت‌نام و ایجاد حساب کاربری</span>
              </div>
            </button>
          </form>

          {/* لینک ورود */}
          <div className="text-center pt-2 border-t border-gray-800/80">
            <p className="text-gray-400 text-xs sm:text-sm">
              قبلاً حساب کاربری ساخته‌اید؟{' '}
              <Link
                href="/login"
                className="text-green-400 hover:text-green-300 font-bold hover:underline transition-colors"
              >
                وارد شوید
              </Link>
            </p>
          </div>
        </div>

        {/* متن کوچک پایین */}
        <p className="text-center text-gray-600 text-xs mt-6">
          با ثبت‌نام، شما <Link href="/rules" className="text-green-400 hover:underline">قوانین و مقررات</Link> و <Link href="/privacy" className="text-green-400 hover:underline">حریم خصوصی</Link> را می‌پذیرید
        </p>
      </div>

      <style jsx>{`
        input:-webkit-autofill,
        input:-webkit-autofill:hover,
        input:-webkit-autofill:focus {
          -webkit-box-shadow: 0 0 0 1000px rgba(17, 24, 31, 1) inset !important;
          -webkit-text-fill-color: white !important;
          border: 1px solid rgb(31, 41, 55) !important;
        }
      `}</style>
    </div>
  );
}
