'use client';

import { useState } from 'react';
import { Mail, Gamepad2, ArrowLeft, CheckCircle2, RefreshCw, KeyRound, ArrowRight, Lock, ShieldCheck } from 'lucide-react';
import Link from 'next/link';

export default function ForgotPasswordForm() {
  const [step, setStep] = useState(1); // 1: درخواست کد, 2: وارد کردن کد و پسورد جدید, 3: اتمام موفقیت‌آمیز
  const [email, setEmail] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(0);

  // مرحله ۱: ارسال کد تایید به ایمیل
  const handleSendCode = (e) => {
    e.preventDefault();
    if (!email.trim()) return;

    setErrorMessage('');
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      setStep(2);
      startCooldown();
    }, 1000);
  };

  // مرحله ۲: ثبت رمز عبور جدید با کد تایید
  const handleResetPassword = (e) => {
    e.preventDefault();
    if (verificationCode.length < 5) {
      setErrorMessage('لطفاً کد تایید را به صورت کامل وارد کنید.');
      return;
    }
    if (newPassword.length < 6) {
      setErrorMessage('رمز عبور جدید باید حداقل ۶ کاراکتر باشد.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setErrorMessage('رمز عبور جدید با تکرار آن مطابقت ندارد.');
      return;
    }

    setErrorMessage('');
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      setStep(3);
    }, 1200);
  };

  const startCooldown = () => {
    setResendCooldown(60);
    const interval = setInterval(() => {
      setResendCooldown((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleResend = () => {
    if (resendCooldown > 0) return;
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      startCooldown();
    }, 1000);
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
          {/* نمایش خطا در صورت وجود */}
          {errorMessage && (
            <div className="bg-red-500/10 border border-red-500/30 text-red-400 text-xs px-4 py-2.5 rounded-xl text-center">
              {errorMessage}
            </div>
          )}

          {/* مرحله ۱: درخواست کد به ایمیل */}
          {step === 1 && (
            <>
              <div className="text-center mb-2">
                <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-400 shadow-[0_0_20px_rgba(74,222,128,0.2)]">
                  <KeyRound className="w-7 h-7" />
                </div>
                <h2 className="text-2xl sm:text-3xl font-black text-white mb-2">بازیابی رمز عبور</h2>
                <p className="text-gray-400 text-xs sm:text-sm leading-relaxed max-w-xs mx-auto">
                  ایمیل حساب کاربری خود را وارد کنید تا کد تایید برای شما ارسال شود.
                </p>
              </div>

              <form onSubmit={handleSendCode} className="flex flex-col gap-4">
                {/* فیلد ایمیل */}
                <div className="relative group">
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-green-400 transition-colors">
                    <Mail className="w-5 h-5" />
                  </div>
                  <input
                    type="email"
                    placeholder="ایمیل ثبت‌شده در گیم‌هاب"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-gray-900/60 text-white px-12 py-3.5 rounded-xl border border-gray-800 focus:outline-none focus:border-green-500/60 focus:ring-2 focus:ring-green-500/20 placeholder-gray-500 text-sm transition-all duration-300"
                    required
                  />
                </div>

                {/* دکمه ارسال کد */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="relative mt-2 w-full bg-gradient-to-r cursor-pointer from-green-500 to-emerald-500 text-black py-3.5 sm:py-4 rounded-xl font-black text-sm sm:text-base hover:from-green-400 hover:to-emerald-400 transition-all duration-300 shadow-[0_0_30px_rgba(74,222,128,0.3)] hover:shadow-[0_0_40px_rgba(74,222,128,0.5)] active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isLoading ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>در حال ارسال...</span>
                    </>
                  ) : (
                    <>
                      <span>ارسال کد تایید</span>
                      <ArrowLeft className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            </>
          )}

          {/* مرحله ۲: وارد کردن کد و رمز عبور جدید */}
          {step === 2 && (
            <>
              <div className="text-center mb-1">
                <div className="w-14 h-14 mx-auto mb-3 rounded-2xl bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-400 shadow-[0_0_20px_rgba(74,222,128,0.2)]">
                  <ShieldCheck className="w-7 h-7" />
                </div>
                <h2 className="text-2xl sm:text-3xl font-black text-white mb-1.5">کد تایید ارسال شد</h2>
                <p className="text-gray-400 text-xs leading-relaxed max-w-xs mx-auto">
                  کد تایید به ایمیل <span className="text-green-400 font-mono font-bold">{email}</span> ارسال شد. کد را وارد و رمز جدید را تعیین کنید.
                </p>
              </div>

              <form onSubmit={handleResetPassword} className="flex flex-col gap-3.5">
                {/* فیلد کد تایید */}
                <div className="relative group">
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-green-400 transition-colors">
                    <KeyRound className="w-5 h-5" />
                  </div>
                  <input
                    type="text"
                    maxLength="6"
                    placeholder="کد تایید ۶ رقمی"
                    value={verificationCode}
                    onChange={(e) => setVerificationCode(e.target.value)}
                    className="w-full bg-gray-900/60 text-white px-12 py-3.5 rounded-xl border border-gray-800 focus:outline-none focus:border-green-500/60 focus:ring-2 focus:ring-green-500/20 placeholder-gray-500 text-sm font-mono text-center tracking-widest transition-all duration-300"
                    required
                  />
                </div>

                {/* رمز عبور جدید */}
                <div className="relative group">
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-green-400 transition-colors">
                    <Lock className="w-5 h-5" />
                  </div>
                  <input
                    type="password"
                    placeholder="رمز عبور جدید"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full bg-gray-900/60 text-white px-12 py-3.5 rounded-xl border border-gray-800 focus:outline-none focus:border-green-500/60 focus:ring-2 focus:ring-green-500/20 placeholder-gray-500 text-sm transition-all duration-300"
                    required
                  />
                </div>

                {/* تکرار رمز عبور جدید */}
                <div className="relative group">
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-green-400 transition-colors">
                    <Lock className="w-5 h-5" />
                  </div>
                  <input
                    type="password"
                    placeholder="تکرار رمز عبور جدید"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full bg-gray-900/60 text-white px-12 py-3.5 rounded-xl border border-gray-800 focus:outline-none focus:border-green-500/60 focus:ring-2 focus:ring-green-500/20 placeholder-gray-500 text-sm transition-all duration-300"
                    required
                  />
                </div>

                {/* دکمه ثبت رمز جدید */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="relative mt-2 w-full bg-gradient-to-r cursor-pointer from-green-500 to-emerald-500 text-black py-3.5 rounded-xl font-black text-sm sm:text-base hover:from-green-400 hover:to-emerald-400 transition-all duration-300 shadow-[0_0_30px_rgba(74,222,128,0.3)] hover:shadow-[0_0_40px_rgba(74,222,128,0.5)] active:scale-[0.98] disabled:opacity-60 flex items-center justify-center gap-2"
                >
                  {isLoading ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>در حال تغییر رمز...</span>
                    </>
                  ) : (
                    <span>تغییر و ذخیره رمز عبور</span>
                  )}
                </button>

                {/* ارسال مجدد کد */}
                <div className="text-center pt-1">
                  <button
                    type="button"
                    onClick={handleResend}
                    disabled={resendCooldown > 0 || isLoading}
                    className="text-xs text-gray-400 hover:text-green-400 disabled:opacity-50 disabled:hover:text-gray-400 transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
                    {resendCooldown > 0 ? (
                      <span>ارسال مجدد کد ({resendCooldown} ثانیه)</span>
                    ) : (
                      <span>کد را دریافت نکردید؟ ارسال مجدد کد</span>
                    )}
                  </button>
                </div>
              </form>
            </>
          )}

          {/* مرحله ۳: تغییر موفقیت‌آمیز رمز */}
          {step === 3 && (
            <div className="text-center py-2 space-y-4">
              <div className="w-16 h-16 mx-auto rounded-3xl bg-green-500/10 border border-green-500/30 flex items-center justify-center text-green-400 shadow-[0_0_30px_rgba(74,222,128,0.3)]">
                <CheckCircle2 className="w-9 h-9" />
              </div>

              <h2 className="text-xl sm:text-2xl font-black text-white">رمز عبور تغییر یافت!</h2>

              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                رمز عبور حساب کاربری شما با موفقیت به روز شد. اکنون می‌توانید با رمز عبور جدید وارد حساب خود شوید.
              </p>

              <div className="pt-3">
                <Link
                  href="/login"
                  className="w-full bg-gradient-to-r from-green-500 to-emerald-500 text-black py-3.5 rounded-xl font-black text-sm hover:from-green-400 hover:to-emerald-400 transition-all shadow-[0_0_25px_rgba(74,222,128,0.3)] flex items-center justify-center gap-2"
                >
                  <span>ورود به حساب کاربری</span>
                  <ArrowLeft className="w-4 h-4" />
                </Link>
              </div>
            </div>
          )}

          {/* بازگشت به صفحه ورود */}
          {step !== 3 && (
            <div className="text-center pt-3 border-t border-gray-800/80">
              <Link
                href="/login"
                className="text-gray-400 hover:text-green-400 font-bold text-xs sm:text-sm inline-flex items-center gap-1.5 transition-colors group"
              >
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                <span>بازگشت به صفحه ورود</span>
              </Link>
            </div>
          )}
        </div>

        {/* متن کوچک پایین */}
        <p className="text-center text-gray-600 text-xs mt-6">
          نیاز به کمک بیشتری دارید؟ با <Link href="/support" className="text-green-400 hover:underline">پشتیبانی گیم‌هاب</Link> در ارتباط باشید.
        </p>
      </div>
    </div>
  );
}
