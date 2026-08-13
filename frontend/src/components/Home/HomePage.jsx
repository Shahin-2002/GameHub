"use client";

import { useState, useMemo } from "react";
import BackgroundGlow from "./BackgroundGlow";
import HeroSection from "./HeroSection";
import StatsSection from "./StatsSection";
import FeaturedGames from "./FeaturedGames";
import GamesListSection from "./GamesListSection";
import CommunityCta from "./CommunityCta";
import { GAMES } from "./homeData";

export default function HomePage() {
  const [activeTab, setActiveTab] = useState("popular");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("همه");

  const filteredGames = useMemo(() => {
    return GAMES.filter((game) => {
      const matchesSearch =
        game.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        game.category.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory =
        selectedCategory === "همه" || game.category.includes(selectedCategory);
      return matchesSearch && matchesCategory;
    }).sort((a, b) => {
      if (activeTab === "popular") {
        return b.viewCount - a.viewCount;
      } else if (activeTab === "latest") {
        return parseInt(b.releaseDate) - parseInt(a.releaseDate);
      } else if (activeTab === "top_rated") {
        return b.criticScore - a.criticScore;
      }
      return 0;
    });
  }, [searchQuery, selectedCategory, activeTab]);

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("همه");
  };

  return (
    <div
      className="min-h-screen bg-black text-white selection:bg-green-500 selection:text-black"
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

        <StatsSection />

        <FeaturedGames />

        <GamesListSection
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          filteredGames={filteredGames}
          onResetFilters={handleResetFilters}
        />

        <CommunityCta />
      </div>
    </div>
  );
}
