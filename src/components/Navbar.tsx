import React from "react";
import { Sparkles, Bookmark, Zap, BookOpen, Lightbulb, CloudRain, Sun, Moon, Leaf, Coffee, History } from "lucide-react";

interface NavbarProps {
  activeTab: "generator" | "topics" | "icebreakers" | "saved" | "pocket" | "history";
  setActiveTab: (tab: "generator" | "topics" | "icebreakers" | "saved" | "pocket" | "history") => void;
  savedCount: number;
  historyCount: number;
  hasActivePlan: boolean;
  onOpenAtmosphere: () => void;
  currentThemeName: string;
  overlayType: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  savedCount,
  historyCount,
  hasActivePlan,
  onOpenAtmosphere,
  currentThemeName,
  overlayType,
}) => {
  const getAtmosphereIcon = () => {
    switch (overlayType) {
      case "rain":
        return <CloudRain className="w-3.5 h-3.5 text-sky-600" />;
      case "sunlight":
        return <Sun className="w-3.5 h-3.5 text-amber-500" />;
      case "twilight":
        return <Moon className="w-3.5 h-3.5 text-purple-600" />;
      case "leaves":
        return <Leaf className="w-3.5 h-3.5 text-emerald-600" />;
      default:
        return <Coffee className="w-3.5 h-3.5 text-amber-800" />;
    }
  };

  return (
    <header className="bg-[#FFFDF9]/90 backdrop-blur-md border-b border-[#E5D9CC] sticky top-0 z-30 shadow-xs">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 h-20 flex items-center justify-between gap-2">
        {/* Editorial Brand */}
        <button
          onClick={() => setActiveTab("generator")}
          className="flex items-baseline space-x-3 text-left group cursor-pointer focus:outline-none shrink-0"
        >
          <span className="text-3xl font-serif font-black tracking-tighter text-[#2C1A11] group-hover:text-[#B45309] transition-colors">
            SPARK
          </span>
          <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#6B5344] hidden lg:inline">
            The Coffee Chat Helper
          </span>
        </button>

        {/* Editorial Navigation */}
        <nav className="flex items-center space-x-1.5 sm:space-x-3 text-[11px] uppercase tracking-widest font-bold overflow-x-auto py-1">
          <button
            onClick={() => setActiveTab("generator")}
            className={`px-3 py-2 flex items-center gap-1.5 transition-all cursor-pointer rounded-lg shrink-0 ${
              activeTab === "generator"
                ? "bg-[#FEF3C7] text-[#78350F] border border-[#FDE68A]"
                : "text-[#6B5344] hover:text-[#2C1A11] hover:bg-[#F5EFE6]"
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-[#B45309]" />
            <span className="hidden md:inline">Plan Builder</span>
            <span className="md:hidden">Build</span>
          </button>

          <button
            onClick={() => setActiveTab("topics")}
            className={`px-3 py-2 flex items-center gap-1.5 transition-all cursor-pointer rounded-lg shrink-0 ${
              activeTab === "topics"
                ? "bg-[#FEF3C7] text-[#78350F] border border-[#FDE68A]"
                : "text-[#6B5344] hover:text-[#2C1A11] hover:bg-[#F5EFE6]"
            }`}
          >
            <Lightbulb className="w-3.5 h-3.5 text-[#B45309]" />
            <span className="hidden md:inline">Topic Spark</span>
            <span className="md:hidden">Topics</span>
          </button>

          <button
            onClick={() => setActiveTab("icebreakers")}
            className={`px-3 py-2 flex items-center gap-1.5 transition-all cursor-pointer rounded-lg shrink-0 ${
              activeTab === "icebreakers"
                ? "bg-[#FEF3C7] text-[#78350F] border border-[#FDE68A]"
                : "text-[#6B5344] hover:text-[#2C1A11] hover:bg-[#F5EFE6]"
            }`}
          >
            <BookOpen className="w-3.5 h-3.5 text-[#B45309]" />
            <span className="hidden md:inline">Icebreaker Bank</span>
            <span className="md:hidden">Library</span>
          </button>

          {hasActivePlan && (
            <button
              onClick={() => setActiveTab("pocket")}
              className={`px-3 py-1.5 text-[10px] uppercase tracking-wider font-extrabold flex items-center gap-1.5 transition-all cursor-pointer rounded-lg shadow-xs shrink-0 ${
                activeTab === "pocket"
                  ? "bg-[#2C1A11] text-[#FFFDF9] border border-[#2C1A11]"
                  : "bg-[#D97706] text-white hover:bg-[#B45309]"
              }`}
            >
              <Zap className="w-3.5 h-3.5 text-[#FDE68A]" />
              <span>Live Pocket</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            </button>
          )}

          <button
            onClick={() => setActiveTab("saved")}
            className={`px-3 py-2 flex items-center gap-1.5 transition-all cursor-pointer rounded-lg shrink-0 ${
              activeTab === "saved"
                ? "bg-[#FEF3C7] text-[#78350F] border border-[#FDE68A]"
                : "text-[#6B5344] hover:text-[#2C1A11] hover:bg-[#F5EFE6]"
            }`}
          >
            <Bookmark className="w-3.5 h-3.5 text-[#B45309]" />
            <span className="hidden sm:inline">Saved Plans</span>
            {savedCount > 0 && (
              <span className="bg-[#2C1A11] text-[#FFFDF9] text-[10px] px-1.5 py-0.5 rounded-full font-bold">
                {savedCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab("history")}
            className={`px-3 py-2 flex items-center gap-1.5 transition-all cursor-pointer rounded-lg shrink-0 ${
              activeTab === "history"
                ? "bg-[#FEF3C7] text-[#78350F] border border-[#FDE68A]"
                : "text-[#6B5344] hover:text-[#2C1A11] hover:bg-[#F5EFE6]"
            }`}
          >
            <History className="w-3.5 h-3.5 text-[#B45309]" />
            <span className="hidden sm:inline">History</span>
            {historyCount > 0 && (
              <span className="bg-[#2C1A11] text-[#FFFDF9] text-[10px] px-1.5 py-0.5 rounded-full font-bold">
                {historyCount}
              </span>
            )}
          </button>

          {/* Atmosphere Builder Selector Trigger */}
          <button
            onClick={onOpenAtmosphere}
            className="px-3 py-2 bg-[#FAF6EE] hover:bg-[#FEF3C7] text-[#2C1A11] border border-[#E5D9CC] hover:border-[#FDE68A] transition-all cursor-pointer rounded-lg flex items-center gap-1.5 shrink-0"
            title="Open Atmosphere Builder & Mood Themes"
          >
            {getAtmosphereIcon()}
            <span className="hidden lg:inline text-[10px] font-extrabold">{currentThemeName}</span>
            <span className="lg:hidden text-[10px] font-extrabold">Atmosphere</span>
          </button>
        </nav>
      </div>
    </header>
  );
};
