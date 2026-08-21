"use client";

import { useState, useMemo, useEffect } from "react";
import BackgroundGlow from "./BackgroundGlow";
import HeroSection from "./HeroSection";
import StatsSection from "./StatsSection";
import FeaturedGames from "./FeaturedGames";
import GamesListSection from "./GamesListSection";
import CommunityCta from "./CommunityCta";

export default function HomePage() {
  const [activeTab, setActiveTab] = useState("popular");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("همه");
  const [backendGames, setBackendGames] = useState([]);
  const [siteStats, setSiteStats] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/v1";

  // بارگذاری بازی‌ها و آمار زنده دیتابیس
  useEffect(() => {
    async function loadCatalogAndStats() {
      setIsLoading(true);
      try {
        const [gamesRes, statsRes] = await Promise.all([
          fetch(`${API_URL}/catalog`),
          fetch(`${API_URL}/catalog/stats`),
        ]);

        if (gamesRes.ok) {
          const data = await gamesRes.json();
          if (Array.isArray(data)) {
            setBackendGames(data);
          }
        }

        if (statsRes.ok) {
          const statsData = await statsRes.json();
          setSiteStats(statsData);
        }
      } catch {
        // ادامه
      } finally {
        setIsLoading(false);
      }
    }

    loadCatalogAndStats();
  }, [API_URL]);

  const filteredGames = useMemo(() => {
    return backendGames
      .filter((game) => {
        const title = game.title || "";
        const genres = Array.isArray(game.genres)
          ? game.genres.join(" ")
          : game.category?.title || game.category || "";

        const matchesSearch =
          title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          genres.toLowerCase().includes(searchQuery.toLowerCase());

        const matchesCategory =
          selectedCategory === "همه" || genres.includes(selectedCategory);

        return matchesSearch && matchesCategory;
      })
      .sort((a, b) => {
        if (activeTab === "popular") {
          return (b.viewsCount || 1000) - (a.viewsCount || 1000);
        } else if (activeTab === "latest") {
          return new Date(b.createdAt || b.releaseDate || 0) - new Date(a.createdAt || a.releaseDate || 0);
        } else if (activeTab === "top_rated") {
          return (Number(b.ratingAverage) || Number(b.criticScore) || 0) - (Number(a.ratingAverage) || Number(a.criticScore) || 0);
        }
        return 0;
      });
  }, [backendGames, searchQuery, selectedCategory, activeTab]);

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("همه");
  };

  return (
    <div
      className="min-h-screen bg-transparent text-slate-100 selection:bg-green-500 selection:text-black relative"
      dir="rtl"
    >
      <BackgroundGlow />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20">
        <HeroSection
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
        />

        <StatsSection stats={siteStats} />

        <FeaturedGames games={backendGames} isLoading={isLoading} />

        <GamesListSection
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          filteredGames={filteredGames}
          onResetFilters={handleResetFilters}
          isLoading={isLoading}
        />

        <CommunityCta />
      </div>
    </div>
  );
}
