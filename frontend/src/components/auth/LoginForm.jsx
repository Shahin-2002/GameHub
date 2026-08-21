'use client';

import { useState } from 'react';
import { Mail, Lock, Gamepad2, LogIn, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { showSuccessAlert, showErrorAlert } from '@/utils/swal';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';

export default function LoginForm() {
  const router = useRouter();
  const { fetchUser } = useAuth();
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/v1';

  const submitHandler = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    setIsLoading(true);

    const loginData = {
      identifier,
      password,
    };

    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify(loginData),
      });

      const data = await response.json();

      if (response.ok) {
        await fetchUser();
        await showSuccessAlert('ورود موفقیت‌آمیز', 'با موفقیت وارد حساب کاربری خود شدید.', 'ادامه');
        router.push('/');
      } else {
        const errorMsg = data?.message || 'ایمیل/نام کاربری یا رمز عبور اشتباه است.';
        setErrorMessage(errorMsg);
        showErrorAlert('خطای ورود', errorMsg);
      }
    } catch (err) {
      const netMsg = 'خطا در برقراری ارتباط با سرور. لطفاً اتصال اینترنت خود را بررسی کنید.';
      setErrorMessage(netMsg);
      showErrorAlert('خطای ارتباط', netMsg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen w-full flex items-center justify-center bg-transparent px-3 sm:px-4 pt-28 sm:pt-32 pb-10 sm:pb-16 relative overflow-x-hidden"
      dir="rtl"
    >
      {/* دکوراسیون پس‌زمینه نئونی */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-cyber-grid [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-70"></div>
        <div className="absolute top-20 right-20 w-96 h-96 bg-green-500/15 rounded-full blur-3xl animate-pulse"></div>
        <div
          className="absolute bottom-20 left-20 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: '1s' }}
        ></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-green-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 w-full max-w-md my-auto">
        {/* لوگو */}
        <div className="flex items-center justify-center gap-3 mb-8 select-none">
          <div className="relative">
            <div className="absolute inset-0 bg-green-400/30 blur-xl rounded-full animate-pulse"></div>
            <Gamepad2 className="w-12 h-12 text-green-400 relative z-10" />
          </div>
          <span className="text-4xl font-black text-white">گیم‌هاب</span>
        </div>

        <div className="bg-slate-900/80 backdrop-blur-2xl border border-slate-800 hover:border-green-500/40 rounded-3xl shadow-[0_0_60px_rgba(0,0,0,0.6)] p-7 sm:p-9 flex flex-col gap-5 transition-all">
          <div className="text-center mb-2">
            <h2 className="text-2xl sm:text-3xl font-black text-white mb-2">خوش برگشتی!</h2>
            <p className="text-gray-400 text-sm">وارد حساب کاربریت در گیم‌هاب شو</p>
          </div>

          {errorMessage && (
            <div className="bg-red-500/10 border border-red-500/30 text-red-400 text-xs sm:text-sm px-4 py-2.5 rounded-xl text-center">
              {errorMessage}
            </div>
          )}

          <form onSubmit={submitHandler} className="flex flex-col gap-4">
            {/* ایمیل یا نام کاربری */}
            <div className="relative group">
              <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-green-400 transition-colors">
                <Mail className="w-5 h-5" />
              </div>
              <input
                type="text"
                placeholder="ایمیل یا نام کاربری"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                className="w-full bg-gray-900/60 text-white px-12 py-3.5 rounded-xl border border-gray-800 focus:outline-none focus:border-green-500/60 focus:ring-2 focus:ring-green-500/20 placeholder-gray-500 text-sm transition-all duration-300 text-right"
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
                placeholder="رمز عبور"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-gray-900/60 text-white px-12 py-3.5 rounded-xl border border-gray-800 focus:outline-none focus:border-green-500/60 focus:ring-2 focus:ring-green-500/20 placeholder-gray-500 text-sm transition-all duration-300 text-right"
                required
              />
            </div>

            {/* یادم بمون و فراموشی رمز */}
            <div className="flex items-center justify-between text-xs sm:text-sm pt-1">
              <label className="flex items-center gap-2 cursor-pointer group select-none">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="w-4 h-4 accent-green-500 rounded cursor-pointer"
                />
                <span className="text-gray-400 group-hover:text-gray-300 transition-colors">
                  مرا به خاطر بسپار
                </span>
              </label>
              <Link
                href="/forgot-password"
                className="text-green-400 hover:text-green-300 font-semibold transition-colors"
              >
                فراموشی رمز عبور؟
              </Link>
            </div>

            {/* دکمه ورود */}
            <button
              type="submit"
              disabled={isLoading}
              className="relative mt-3 w-full bg-gradient-to-r cursor-pointer from-green-500 to-emerald-500 text-black py-3.5 sm:py-4 rounded-xl font-black text-base sm:text-lg hover:from-green-400 hover:to-emerald-400 transition-all duration-300 shadow-[0_0_30px_rgba(74,222,128,0.3)] hover:shadow-[0_0_40px_rgba(74,222,128,0.5)] active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed"
            >
              <div className="relative flex items-center justify-center gap-2">
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>در حال ورود...</span>
                  </>
                ) : (
                  <>
                    <LogIn className="w-5 h-5" />
                    <span>ورود به حساب کاربری</span>
                  </>
                )}
              </div>
            </button>
          </form>

          {/* لینک ثبت‌نام */}
          <div className="text-center pt-2 border-t border-gray-800/80">
            <p className="text-gray-400 text-xs sm:text-sm">
              هنوز حساب کاربری نداری؟{' '}
              <Link
                href="/register"
                className="text-green-400 hover:text-green-300 font-bold hover:underline transition-colors"
              >
                ثبت‌نام رایگان
              </Link>
            </p>
          </div>
        </div>

        {/* متن کوچک پایین */}
        <p className="text-center text-gray-600 text-xs mt-6">
          با ورود، شما <Link href="/rules" className="text-green-400 hover:underline">قوانین و مقررات</Link> گیم‌هاب را می‌پذیرید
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
