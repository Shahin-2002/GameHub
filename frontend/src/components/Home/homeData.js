import { Gamepad2, Award, Users, Star } from "lucide-react";

export const CATEGORIES = ["همه", "اکشن", "RPG", "اکشن-ماجرایی", "شوتر", "استراتژی"];

export const FEATURED_GAMES = [
  {
    id: 1,
    title: "Cyberpunk 2077",
    image:
      "https://api2.zoomg.ir/media/2020-11-cyberpunk-2077-01-66cc7d0a2b5676090d01f2f2?w=1680&q=80",
    criticScore: 8.5,
    userScore: 7.8,
    reviews: 342,
    category: "RPG",
    releaseDate: "2020",
    isNew: false,
  },
  {
    id: 2,
    title: "Red Dead Redemption 2",
    image:
      "https://par30games.net/wp-content/uploads/2021/05/Red-Dead-Redemption-2-8.jpg",
    criticScore: 9.7,
    userScore: 9.2,
    reviews: 528,
    category: "اکشن-ماجرایی",
    releaseDate: "2018",
    isNew: false,
  },
  {
    id: 3,
    title: "Elden Ring",
    image:
      "https://api2.zoomg.ir/media/2021-7-elden-ring-logo-66cc7d0c2b5676090d02301f",
    criticScore: 9.6,
    userScore: 9.4,
    reviews: 612,
    category: "RPG",
    releaseDate: "2024",
    isNew: true,
  },
];

export const GAMES = [
  {
    id: 4,
    title: "God of War Ragnarök",
    image:
      "https://api2.zoomg.ir/media/2022-10-god-of-war-ragnarok-battle-66cc7d0f2b5676090d028f9f?w=1920&q=80",
    criticScore: 9.4,
    userScore: 9.1,
    reviews: 428,
    views: "1.2M",
    viewCount: 1200000,
    category: "اکشن",
    releaseDate: "2024",
    isNew: true,
  },
  {
    id: 5,
    title: "Baldur's Gate 3",
    image:
      "https://vgdl.ir/wp-content/uploads/2025/05/Baldurs-gate-3-chatacter-creation-guide.jpg",
    criticScore: 9.6,
    userScore: 9.3,
    reviews: 892,
    views: "2.1M",
    viewCount: 2100000,
    category: "RPG",
    releaseDate: "2023",
    isNew: false,
  },
  {
    id: 6,
    title: "The Last of Us Part II",
    image: "https://gamefa.com/wp-content/uploads/2020/06/1-2.jpg.webp",
    criticScore: 9.3,
    userScore: 8.5,
    reviews: 734,
    views: "1.8M",
    viewCount: 1800000,
    category: "اکشن-ماجرایی",
    releaseDate: "2020",
    isNew: false,
  },
  {
    id: 7,
    title: "Spider-Man 2",
    image:
      "https://gamefa.com/wp-content/uploads/2023/06/FyH7BGwaQAEHi4b.jpg.webp",
    criticScore: 9.0,
    userScore: 8.8,
    reviews: 456,
    views: "1.5M",
    viewCount: 1500000,
    category: "اکشن",
    releaseDate: "2023",
    isNew: false,
  },
  {
    id: 8,
    title: "Hogwarts Legacy",
    image:
      "https://vigiato.net/wp-content/uploads/2023/02/EGS_HogwartsLegacy_AvalancheSoftware_S1_2560x1440-2baf3188eb3c1aa248bcc1af6a927b7e.jpeg",
    criticScore: 8.4,
    userScore: 8.7,
    reviews: 621,
    views: "1.9M",
    viewCount: 1900000,
    category: "RPG",
    releaseDate: "2023",
    isNew: false,
  },
  {
    id: 9,
    title: "Starfield",
    image:
      "https://par30games.net/wp-content/uploads/2023/10/Starfield-Story.jpg",
    criticScore: 8.7,
    userScore: 7.9,
    reviews: 512,
    views: "1.4M",
    viewCount: 1400000,
    category: "RPG",
    releaseDate: "2024",
    isNew: true,
  },
];

export const STATS = [
  { label: "بازی‌های نقد شده", value: "+۵۰۰", icon: Gamepad2 },
  { label: "نقد و بررسی تخصصی", value: "+۱,۲۰۰", icon: Award },
  { label: "کاربران فعال گیم‌هاب", value: "+۵۰,۰۰۰", icon: Users },
  { label: "امتیاز و رضایت کاربران", value: "۹۹٪", icon: Star },
];

export const getScoreColor = (score) => {
  if (score >= 9) return "text-green-400";
  if (score >= 7.5) return "text-yellow-400";
  return "text-orange-400";
};

export const DEFAULT_FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&q=80";
