'use client';

import { useState, useEffect, useRef } from 'react';
import {
  Mail,
  Gamepad2,
  Lock,
  Check,
  CheckCircle2,
  KeyRound,
  Loader2,
  Clock,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';
import Link from 'next/link';
import { showSuccessAlert, showErrorAlert, showToast } from '@/utils/swal';

export default function ForgotPasswordForm() {
  const [step, setStep] = useState(1); // 1: ایمیل, 2: کد OTP و رمز جدید, 3: موفقیت

  const [email, setEmail] = useState('');
  const [otpDigits, setOtpDigits] = useState(['', '', '', '', '']);
  const otpInputsRef = useRef([]);

  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [timer, setTimer] = useState(120);
  const [isTimerActive, setIsTimerActive] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/v1';

  // مدیریت تایمر
  useEffect(() => {
    let interval = null;
    if (isTimerActive && timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    } else if (timer === 0) {
      setIsTimerActive(false);
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isTimerActive, timer]);

  // مرحله ۱: ارسال کد بازیابی
  const handleSendCode = async (e) => {
    if (e) e.preventDefault();
    if (!email.trim()) return;

    setErrorMessage('');
    setIsLoading(true);

    try {
      const response = await fetch(`${API_URL}/auth/forgot-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (response.ok) {
        showToast('success', 'کد تایید ۵ رقمی به ایمیل شما ارسال شد.');
        setStep(2);
        setTimer(120);
        setIsTimerActive(true);
        setOtpDigits(['', '', '', '', '']);
        setTimeout(() => {
          otpInputsRef.current[0]?.focus();
        }, 200);
      } else {
        const errorMsg = data?.message || 'خطا در ارسال کد تایید';
        setErrorMessage(errorMsg);
        showErrorAlert('خطا', errorMsg);
      }
    } catch (err) {
      const netMsg = 'خطا در برقراری ارتباط با سرور. لطفاً دوباره تلاش کنید.';
      setErrorMessage(netMsg);
      showErrorAlert('خطای ارتباط', netMsg);
    } finally {
      setIsLoading(false);
    }
  };

  // تغییر فیلدهای OTP
  const handleOtpChange = (index, value) => {
    const cleanVal = value.replace(/[^0-9]/g, '');
    const newDigits = [...otpDigits];

    if (cleanVal.length > 1) {
      const pasted = cleanVal.slice(0, 5).split('');
      for (let i = 0; i < 5; i++) {
        newDigits[i] = pasted[i] || '';
      }
      setOtpDigits(newDigits);
      const lastIndex = Math.min(pasted.length, 4);
      otpInputsRef.current[lastIndex]?.focus();
      return;
    }

    newDigits[index] = cleanVal;
    setOtpDigits(newDigits);

    if (cleanVal && index < 4) {
      otpInputsRef.current[index + 1]?.focus();
    }
  };

  // کنترل Backspace
  const handleOtpKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otpDigits[index] && index > 0) {
      otpInputsRef.current[index - 1]?.focus();
    }
  };

  // مرحله ۲: ثبت رمز عبور جدید
  const handleResetPassword = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    const code = otpDigits.join('');
    if (code.length !== 5) {
      const msg = 'لطفاً کد تایید ۵ رقمی را کامل وارد کنید.';
      setErrorMessage(msg);
      showErrorAlert('کد ناقص', msg);
      return;
    }

    if (newPassword.length < 6) {
      const msg = 'رمز عبور جدید باید حداقل ۶ کاراکتر باشد.';
      setErrorMessage(msg);
      showErrorAlert('خطای رمز عبور', msg);
      return;
    }

    if (newPassword !== confirmPassword) {
      const msg = 'رمز عبور جدید با تکرار آن مطابقت ندارد.';
      setErrorMessage(msg);
      showErrorAlert('عدم تطابق رمز', msg);
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch(`${API_URL}/auth/reset-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          code,
          newPassword,
          confirmPassword,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        showSuccessAlert('تغییر موفق رمز عبور', 'رمز عبور شما با موفقیت تغییر کرد. اکنون می‌توانید وارد شوید.', 'ورود');
        setStep(3);
      } else {
        const errorMsg = data?.message || 'کد تایید نامعتبر است یا خطایی رخ داد.';
        setErrorMessage(errorMsg);
        showErrorAlert('خطا در تغییر رمز', errorMsg);
      }
    } catch (err) {
      const netMsg = 'خطا در برقراری ارتباط با سرور.';
      setErrorMessage(netMsg);
      showErrorAlert('خطای ارتباط', netMsg);
    } finally {
      setIsLoading(false);
    }
  };

  const formatTimer = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <div
      className="min-h-screen w-full flex items-center justify-center bg-transparent px-3 sm:px-4 pt-28 sm:pt-32 pb-10 sm:pb-16 relative overflow-x-hidden"
      dir="rtl"
    >
      {/* دکوراسیون پس‌زمینه نئونی */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-cyber-grid [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-70"></div>
        <div className="absolute top-10 sm:top-20 right-10 sm:right-20 w-64 sm:w-96 h-64 sm:h-96 bg-green-500/15 rounded-full blur-3xl animate-pulse"></div>
        <div
          className="absolute bottom-10 sm:bottom-20 left-10 sm:left-20 w-60 sm:w-80 h-60 sm:h-80 bg-blue-600/10 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: '1s' }}
        ></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] sm:w-[600px] h-[350px] sm:h-[600px] bg-green-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 w-full max-w-[420px] sm:max-w-md my-auto">
        {/* لوگو بدون لینک */}
        <div className="flex items-center justify-center gap-2.5 sm:gap-3 mb-6 sm:mb-8 select-none">
          <div className="relative">
            <div className="absolute inset-0 bg-green-400/30 blur-xl rounded-full animate-pulse"></div>
            <Gamepad2 className="w-9 h-9 sm:w-12 sm:h-12 text-green-400 relative z-10" />
          </div>
          <span className="text-3xl sm:text-4xl font-black text-white">گیم‌هاب</span>
        </div>

        <div className="bg-slate-900/80 backdrop-blur-2xl border border-slate-800 hover:border-green-500/40 rounded-2xl sm:rounded-3xl shadow-[0_0_60px_rgba(0,0,0,0.6)] p-5 sm:p-8 flex flex-col gap-4 sm:gap-5 transition-all">
          {/* هدر */}
          <div className="text-center mb-1">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-white mb-1.5">
              {step === 1 && 'بازیابی رمز عبور'}
              {step === 2 && 'کد تایید و رمز جدید'}
              {step === 3 && 'تغییر موفقیت‌آمیز'}
            </h2>
            <p className="text-gray-400 text-xs sm:text-sm">
              {step === 1 && 'ایمیل حساب کاربری خود را وارد کنید'}
              {step === 2 && `کد تایید ارسال شده به ${email} را وارد کنید`}
              {step === 3 && 'رمز عبور شما با موفقیت به‌روزرسانی شد'}
            </p>
          </div>

          {/* پیام خطا */}
          {errorMessage && (
            <div className="bg-red-500/10 border border-red-500/30 text-red-400 text-xs sm:text-sm px-3.5 py-2.5 rounded-xl text-center">
              {errorMessage}
            </div>
          )}

          {/* ===================== مرحله ۱: ورود ایمیل ===================== */}
          {step === 1 && (
            <form onSubmit={handleSendCode} className="flex flex-col gap-3.5 sm:gap-4">
              <div className="relative group">
                <div className="absolute right-3.5 sm:right-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-green-400 transition-colors">
                  <Mail className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <input
                  type="email"
                  placeholder="ایمیل حساب کاربری شما"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-gray-900/60 text-white pr-10 pl-4 sm:pr-12 sm:pl-4 py-2.5 sm:py-3 rounded-xl border border-gray-800 focus:outline-none focus:border-green-500/60 focus:ring-2 focus:ring-green-500/20 placeholder-gray-500 text-xs sm:text-sm transition-all duration-300 text-right"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="relative mt-2 w-full bg-gradient-to-r cursor-pointer from-green-500 to-emerald-500 text-black py-3 sm:py-3.5 rounded-xl font-black text-sm sm:text-base hover:from-green-400 hover:to-emerald-400 transition-all duration-300 shadow-[0_0_30px_rgba(74,222,128,0.3)] hover:shadow-[0_0_40px_rgba(74,222,128,0.5)] active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed"
              >
                <div className="relative flex items-center justify-center gap-2">
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 sm:w-5 sm:h-5 animate-spin" />
                      <span>در حال ارسال کد...</span>
                    </>
                  ) : (
                    <>
                      <KeyRound className="w-4 h-4 sm:w-5 sm:h-5" />
                      <span>ارسال کد تایید به ایمیل</span>
                    </>
                  )}
                </div>
              </button>
            </form>
          )}

          {/* ===================== مرحله ۲: کد OTP و رمز عبور جدید ===================== */}
          {step === 2 && (
            <form onSubmit={handleResetPassword} className="flex flex-col gap-3.5 sm:gap-4">
              {/* بنر ایمیل */}
              <div className="flex items-center justify-between bg-gray-900/80 border border-gray-800 p-2.5 sm:p-3 rounded-xl">
                <div className="flex items-center gap-2 text-gray-300 text-xs sm:text-sm overflow-hidden">
                  <Mail className="w-4 h-4 text-green-400 shrink-0" />
                  <span className="font-mono truncate">{email}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="text-green-400 hover:text-green-300 text-xs font-bold hover:underline cursor-pointer shrink-0 mr-2"
                >
                  ویرایش
                </button>
              </div>

              {/* ورودی ۵ رقمی OTP */}
              <div className="flex flex-col items-center gap-2.5">
                <label className="text-gray-300 text-xs sm:text-sm font-medium text-center">
                  کد ۵ رقمی ارسالی را وارد کنید:
                </label>
                <div className="flex justify-center gap-1.5 sm:gap-2.5 w-full max-w-[340px]" dir="ltr">
                  {otpDigits.map((digit, idx) => (
                    <input
                      key={idx}
                      ref={(el) => (otpInputsRef.current[idx] = el)}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleOtpChange(idx, e.target.value)}
                      onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                      className="w-11 h-13 sm:w-13 sm:h-15 text-center text-xl sm:text-2xl font-bold bg-gray-900/90 text-green-400 border border-gray-700 rounded-xl focus:outline-none focus:border-green-400 focus:ring-2 focus:ring-green-400/20 transition-all duration-200"
                    />
                  ))}
                </div>
              </div>

              {/* تایمر و ارسال مجدد */}
              <div className="flex items-center justify-center gap-2 text-xs sm:text-sm">
                {isTimerActive ? (
                  <div className="flex items-center gap-1.5 text-gray-400">
                    <Clock className="w-4 h-4 text-green-400 animate-pulse" />
                    <span>ارسال مجدد کد تا:</span>
                    <span className="font-mono text-green-400 font-bold">{formatTimer(timer)}</span>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={handleSendCode}
                    disabled={isLoading}
                    className="flex items-center gap-1.5 text-green-400 hover:text-green-300 font-bold hover:underline cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>ارسال مجدد کد تایید</span>
                  </button>
                )}
              </div>

              {/* رمز عبور جدید */}
              <div className="relative group">
                <div className="absolute right-3.5 sm:right-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-green-400 transition-colors">
                  <Lock className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <input
                  type="password"
                  placeholder="رمز عبور جدید (حداقل ۶ کاراکتر)"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full bg-gray-900/60 text-white pr-10 pl-4 sm:pr-12 sm:pl-4 py-2.5 sm:py-3 rounded-xl border border-gray-800 focus:outline-none focus:border-green-500/60 focus:ring-2 focus:ring-green-500/20 placeholder-gray-500 text-xs sm:text-sm transition-all duration-300 text-right"
                  required
                />
              </div>

              {/* تکرار رمز عبور جدید */}
              <div className="relative group">
                <div className="absolute right-3.5 sm:right-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-green-400 transition-colors">
                  <Check className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <input
                  type="password"
                  placeholder="تکرار رمز عبور جدید"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full bg-gray-900/60 text-white pr-10 pl-4 sm:pr-12 sm:pl-4 py-2.5 sm:py-3 rounded-xl border border-gray-800 focus:outline-none focus:border-green-500/60 focus:ring-2 focus:ring-green-500/20 placeholder-gray-500 text-xs sm:text-sm transition-all duration-300 text-right"
                  required
                />
              </div>

              {/* دکمه ذخیره رمز جدید */}
              <button
                type="submit"
                disabled={isLoading || otpDigits.join('').length !== 5}
                className="relative mt-2 w-full bg-gradient-to-r cursor-pointer from-green-500 to-emerald-500 text-black py-3 sm:py-3.5 rounded-xl font-black text-sm sm:text-base hover:from-green-400 hover:to-emerald-400 transition-all duration-300 shadow-[0_0_30px_rgba(74,222,128,0.3)] hover:shadow-[0_0_40px_rgba(74,222,128,0.5)] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <div className="relative flex items-center justify-center gap-2">
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 sm:w-5 sm:h-5 animate-spin" />
                      <span>در حال تغییر رمز عبور...</span>
                    </>
                  ) : (
                    <>
                      <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5" />
                      <span>ثبت و تغییر رمز عبور</span>
                    </>
                  )}
                </div>
              </button>
            </form>
          )}

          {/* ===================== مرحله ۳: موفقیت ===================== */}
          {step === 3 && (
            <div className="flex flex-col items-center text-center gap-3.5 sm:gap-4 py-2 sm:py-4">
              <div className="w-14 h-14 sm:w-16 sm:h-16 bg-green-500/20 border border-green-500/40 rounded-full flex items-center justify-center text-green-400">
                <CheckCircle2 className="w-8 h-8 sm:w-10 sm:h-10" />
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-black text-white mb-1">رمز عبور با موفقیت تغییر کرد!</h3>
                <p className="text-gray-400 text-xs sm:text-sm">
                  اکنون می‌توانید با استفاده از رمز عبور جدید خود وارد حساب کاربری شوید.
                </p>
              </div>
              <Link
                href="/login"
                className="mt-2 sm:mt-3 w-full bg-gradient-to-r from-green-500 to-emerald-500 text-black py-3 sm:py-3.5 rounded-xl font-bold text-center text-sm sm:text-base hover:from-green-400 hover:to-emerald-400 transition-all"
              >
                ورود به حساب کاربری
              </Link>
            </div>
          )}

          {/* لینک بازگشت به ورود */}
          {step !== 3 && (
            <div className="text-center pt-2 border-t border-gray-800/80">
              <p className="text-gray-400 text-xs sm:text-sm">
                رمز عبور خود را به یاد دارید؟{' '}
                <Link
                  href="/login"
                  className="text-green-400 hover:text-green-300 font-bold hover:underline transition-colors"
                >
                  وارد شوید
                </Link>
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
