export const CATEGORIES = [
  "همه",
  "اکشن",
  "نقش‌آفرینی (RPG)",
  "جهان‌باز (Open World)",
  "شوتر اول‌شخص (FPS)",
  "ترسناک و بقا",
  "ماجراجویی",
  "استراتژیک",
  "مسابقه‌ای (Racing)",
];

export const getScoreColor = (score) => {
  if (score >= 9) return "text-green-400";
  if (score >= 7.5) return "text-yellow-400";
  return "text-orange-400";
};

export const DEFAULT_FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&q=80";
