export default function BackgroundGlow() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* پترن مشبک ظریف */}
      <div className="absolute inset-0 bg-cyber-grid [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-70"></div>

      {/* هاله بالایی مرکزی (سبز گیمینگی) */}
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[750px] h-[500px] bg-gradient-to-b from-green-500/20 via-emerald-600/10 to-transparent rounded-full blur-[100px]"></div>

      {/* نور نئونی آبی اقیانوسی/سایبرپانک سمت راست */}
      <div className="absolute top-24 -right-20 w-[550px] h-[550px] bg-blue-500/15 dark:bg-blue-600/15 rounded-full blur-[140px] animate-pulse"></div>

      {/* نور قرمز/زرشکی گیمینگی پرانرژی سمت چپ بالا */}
      <div
        className="absolute top-1/4 -left-24 w-[500px] h-[500px] bg-rose-500/15 dark:bg-red-600/15 rounded-full blur-[140px] animate-pulse"
        style={{ animationDelay: "2s" }}
      ></div>

      {/* هاله نیلی/بنفش ملایم در میانه */}
      <div
        className="absolute top-2/3 right-10 w-[450px] h-[450px] bg-indigo-500/10 dark:bg-indigo-600/15 rounded-full blur-[130px] animate-pulse"
        style={{ animationDelay: "4s" }}
      ></div>

      {/* نور مخفی سبز/زمردی پایین صفحه */}
      <div
        className="absolute bottom-10 left-1/4 w-[500px] h-[500px] bg-emerald-500/15 rounded-full blur-[130px] animate-pulse"
        style={{ animationDelay: "3.5s" }}
      ></div>
    </div>
  );
}
