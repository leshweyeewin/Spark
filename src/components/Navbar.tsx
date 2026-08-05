import React, { useState, useRef, useEffect } from "react";
import { Sparkles, Bookmark, Zap, BookOpen, Lightbulb, CloudRain, Sun, Moon, Leaf, Coffee, History, ChevronDown, Menu, X, HelpCircle } from "lucide-react";

interface NavbarProps {
  activeTab: "generator" | "topics" | "icebreakers" | "saved" | "pocket" | "history";
  setActiveTab: (tab: "generator" | "topics" | "icebreakers" | "saved" | "pocket" | "history") => void;
  savedCount: number;
  historyCount: number;
  hasActivePlan: boolean;
  onOpenAtmosphere: () => void;
  onOpenGuide?: () => void;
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
  onOpenGuide,
  currentThemeName,
  overlayType,
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  // Close mobile menu on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(event.target as Node)) {
        setIsMobileMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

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

  const menuItems: { id: "generator" | "topics" | "icebreakers" | "saved" | "pocket" | "history"; label: string; icon: React.ReactNode; badge?: number; isSpecial?: boolean }[] = [
    { id: "generator", label: "Plan Builder", icon: <Sparkles className="w-4 h-4 text-[#B45309]" /> },
    { id: "topics", label: "Topic Spark", icon: <Lightbulb className="w-4 h-4 text-[#B45309]" /> },
    { id: "icebreakers", label: "Icebreakers", icon: <BookOpen className="w-4 h-4 text-[#B45309]" /> },
    ...(hasActivePlan ? [{ id: "pocket" as const, label: "Live Pocket Mode", icon: <Zap className="w-4 h-4 text-[#FDE68A]" />, isSpecial: true }] : []),
    { id: "saved", label: "Saved Plans", icon: <Bookmark className="w-4 h-4 text-[#B45309]" />, badge: savedCount },
    { id: "history", label: "Chat History", icon: <History className="w-4 h-4 text-[#B45309]" />, badge: historyCount },
  ];

  const currentItem = menuItems.find((item) => item.id === activeTab) || menuItems[0];

  return (
    <header className="bg-[#FFFDF9]/95 backdrop-blur-md border-b border-[#E5D9CC] sticky top-0 z-30 shadow-xs font-sans">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 h-16 sm:h-20 flex items-center justify-between gap-2 relative">
        {/* Editorial Brand */}
        <button
          onClick={() => {
            setActiveTab("generator");
            setIsMobileMenuOpen(false);
          }}
          className="flex items-baseline space-x-2 text-left group cursor-pointer focus:outline-none shrink-0"
        >
          <span className="text-2xl sm:text-3xl font-serif font-black tracking-tighter text-[#2C1A11] group-hover:text-[#B45309] transition-colors">
            SPARK
          </span>
          <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#6B5344] hidden lg:inline">
            The Coffee Chat Helper
          </span>
        </button>

        {/* DESKTOP NAVIGATION (Large Desktop screens & up) */}
        <nav className="hidden xl:flex items-center space-x-1.5 text-[11px] uppercase tracking-widest font-bold py-1">
          <button
            onClick={() => setActiveTab("generator")}
            className={`px-3 py-1.5 flex items-center gap-1.5 transition-all cursor-pointer rounded-lg shrink-0 ${
              activeTab === "generator"
                ? "bg-[#FEF3C7] text-[#78350F] border border-[#FDE68A]"
                : "text-[#6B5344] hover:text-[#2C1A11] hover:bg-[#F5EFE6]"
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-[#B45309]" />
            <span>Plan Builder</span>
          </button>

          <button
            onClick={() => setActiveTab("topics")}
            className={`px-3 py-1.5 flex items-center gap-1.5 transition-all cursor-pointer rounded-lg shrink-0 ${
              activeTab === "topics"
                ? "bg-[#FEF3C7] text-[#78350F] border border-[#FDE68A]"
                : "text-[#6B5344] hover:text-[#2C1A11] hover:bg-[#F5EFE6]"
            }`}
          >
            <Lightbulb className="w-3.5 h-3.5 text-[#B45309]" />
            <span>Topic Spark</span>
          </button>

          <button
            onClick={() => setActiveTab("icebreakers")}
            className={`px-3 py-1.5 flex items-center gap-1.5 transition-all cursor-pointer rounded-lg shrink-0 ${
              activeTab === "icebreakers"
                ? "bg-[#FEF3C7] text-[#78350F] border border-[#FDE68A]"
                : "text-[#6B5344] hover:text-[#2C1A11] hover:bg-[#F5EFE6]"
            }`}
          >
            <BookOpen className="w-3.5 h-3.5 text-[#B45309]" />
            <span>Icebreakers</span>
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
            className={`px-3 py-1.5 flex items-center gap-1.5 transition-all cursor-pointer rounded-lg shrink-0 ${
              activeTab === "saved"
                ? "bg-[#FEF3C7] text-[#78350F] border border-[#FDE68A]"
                : "text-[#6B5344] hover:text-[#2C1A11] hover:bg-[#F5EFE6]"
            }`}
          >
            <Bookmark className="w-3.5 h-3.5 text-[#B45309]" />
            <span>Saved</span>
            {savedCount > 0 && (
              <span className="bg-[#2C1A11] text-[#FFFDF9] text-[10px] px-1.5 py-0.5 rounded-full font-bold">
                {savedCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab("history")}
            className={`px-3 py-1.5 flex items-center gap-1.5 transition-all cursor-pointer rounded-lg shrink-0 ${
              activeTab === "history"
                ? "bg-[#FEF3C7] text-[#78350F] border border-[#FDE68A]"
                : "text-[#6B5344] hover:text-[#2C1A11] hover:bg-[#F5EFE6]"
            }`}
          >
            <History className="w-3.5 h-3.5 text-[#B45309]" />
            <span>History</span>
            {historyCount > 0 && (
              <span className="bg-[#2C1A11] text-[#FFFDF9] text-[10px] px-1.5 py-0.5 rounded-full font-bold">
                {historyCount}
              </span>
            )}
          </button>

          {/* Simplified, non-intrusive Help icon button */}
          {onOpenGuide && (
            <button
              onClick={onOpenGuide}
              className="p-1.5 sm:px-2.5 sm:py-1.5 bg-[#FAF6EE] hover:bg-[#FEF3C7] text-[#2C1A11] border border-[#E5D9CC] hover:border-[#FDE68A] transition-all cursor-pointer rounded-lg flex items-center gap-1.5 shrink-0 ml-1 group relative"
              title="Interactive Walkthrough & Feature Help"
              aria-label="Help & Walkthrough"
            >
              <HelpCircle className="w-4 h-4 text-[#B45309] group-hover:scale-110 transition-transform" />
              <span className="hidden sm:inline text-[10px] uppercase tracking-wider font-extrabold text-[#78350F]">
                Help
              </span>
            </button>
          )}

          {/* Atmosphere Trigger */}
          <button
            onClick={onOpenAtmosphere}
            className="px-2.5 py-1.5 bg-[#FAF6EE] hover:bg-[#FEF3C7] text-[#2C1A11] border border-[#E5D9CC] hover:border-[#FDE68A] transition-all cursor-pointer rounded-lg flex items-center gap-1.5 shrink-0 ml-1"
            title="Open Atmosphere Builder & Mood Themes"
          >
            {getAtmosphereIcon()}
            <span className="text-[10px] font-extrabold">{currentThemeName}</span>
          </button>
        </nav>

        {/* MOBILE & TABLET NAVIGATION (Vertical Dropdown + Atmosphere Trigger) */}
        <div className="flex xl:hidden items-center gap-1.5" ref={mobileMenuRef}>
          {/* Help Button for Mobile */}
          {onOpenGuide && (
            <button
              onClick={onOpenGuide}
              className="p-2 bg-[#FAF6EE] hover:bg-[#FEF3C7] text-[#2C1A11] border border-[#E5D9CC] rounded-xl flex items-center justify-center shrink-0 cursor-pointer transition-colors"
              title="Help & Interactive Walkthrough"
              aria-label="Help & Walkthrough"
            >
              <HelpCircle className="w-4 h-4 text-[#B45309]" />
            </button>
          )}

          {/* Atmosphere Button for Mobile */}
          <button
            onClick={onOpenAtmosphere}
            className="p-2 bg-[#FAF6EE] text-[#2C1A11] border border-[#E5D9CC] rounded-xl flex items-center justify-center shrink-0 cursor-pointer"
            title="Atmosphere"
          >
            {getAtmosphereIcon()}
          </button>

          {/* Mobile Vertical Dropdown Trigger Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="bg-[#2C1A11] text-[#FFFDF9] px-3 py-2 rounded-xl border border-[#4A3020] flex items-center gap-2 transition-all cursor-pointer shadow-xs"
          >
            <div className="flex items-center gap-1.5">
              {currentItem.icon}
              <span className="text-xs font-black uppercase tracking-wider text-[#FDE68A] max-w-[100px] truncate">
                {currentItem.label}
              </span>
              {currentItem.badge !== undefined && currentItem.badge > 0 && (
                <span className="bg-[#B45309] text-white text-[9px] font-mono px-1.5 py-0.2 rounded-full font-bold">
                  {currentItem.badge}
                </span>
              )}
            </div>
            <ChevronDown
              className={`w-4 h-4 text-[#FDE68A] transition-transform duration-200 ${
                isMobileMenuOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {/* Mobile Dropdown Popover Menu */}
          {isMobileMenuOpen && (
            <div className="absolute top-14 right-4 w-60 bg-[#2C1A11] text-[#FFFDF9] border border-[#4A3020] rounded-2xl shadow-2xl p-2 z-50 animate-fade-in space-y-1">
              <div className="px-3 py-2 border-b border-[#4A3020] flex items-center justify-between text-[10px] uppercase tracking-widest text-[#FDE68A] font-extrabold">
                <span>Navigation Menu</span>
                <X className="w-3.5 h-3.5 cursor-pointer" onClick={() => setIsMobileMenuOpen(false)} />
              </div>

              <div className="space-y-1 pt-1">
                {menuItems.map((item) => {
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        setActiveTab(item.id);
                        setIsMobileMenuOpen(false);
                      }}
                      className={`w-full px-3 py-2.5 rounded-xl flex items-center justify-between text-xs font-bold transition-all cursor-pointer text-left ${
                        item.isSpecial
                          ? "bg-[#D97706] text-white"
                          : isActive
                          ? "bg-[#3D2619] text-[#FDE68A] border border-[#6B5344]"
                          : "text-[#E5D9CC] hover:bg-[#3D2619] hover:text-white"
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        {item.icon}
                        <span className="uppercase tracking-wider text-[11px] font-extrabold">
                          {item.label}
                        </span>
                      </div>

                      {item.badge !== undefined && item.badge > 0 && (
                        <span className="bg-[#B45309] text-white text-[10px] font-mono px-2 py-0.5 rounded-full">
                          {item.badge}
                        </span>
                      )}

                      {item.isSpecial && (
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

