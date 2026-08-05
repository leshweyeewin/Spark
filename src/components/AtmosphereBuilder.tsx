import React from "react";
import { Coffee, CloudRain, Sun, Moon, Leaf, Sparkles, X, Check, Eye } from "lucide-react";

export interface AtmosphereTheme {
  id: string;
  name: string;
  tagline: string;
  vibeTag: string;
  bgClass: string;
  textColor: string;
  cardBg: string;
  accentBg: string;
  accentText: string;
  accentBorder: string;
  overlayType: "steam" | "rain" | "sunlight" | "twilight" | "leaves";
  ambientTip: string;
  previewGradient: string;
}

export const ATMOSPHERE_THEMES: AtmosphereTheme[] = [
  {
    id: "cozy-espresso",
    name: "Cozy Espresso",
    tagline: "Rich roasted aroma & warm wooden counters",
    vibeTag: "Classic Coffeehouse",
    bgClass: "bg-[#FAF6EE]",
    textColor: "#2C1A11",
    cardBg: "#FFFDF9",
    accentBg: "bg-[#FEF3C7]",
    accentText: "text-[#78350F]",
    accentBorder: "border-[#FDE68A]",
    overlayType: "steam",
    ambientTip: "Best paired with jazz instrumental or espresso machine hum.",
    previewGradient: "from-[#2C1A11] via-[#D97706] to-[#FAF6EE]",
  },
  {
    id: "rainy-cafe",
    name: "Rainy Cafe Window",
    tagline: "Soft raindrops pattering against glass",
    vibeTag: "Calm & Reflective",
    bgClass: "bg-[#F0F4F8]",
    textColor: "#1E293B",
    cardBg: "#F8FAFC",
    accentBg: "bg-[#E0F2FE]",
    accentText: "text-[#0369A1]",
    accentBorder: "border-[#BAE6FD]",
    overlayType: "rain",
    ambientTip: "Perfect for deep, thoughtful, one-on-one career conversations.",
    previewGradient: "from-[#0F172A] via-[#0284C7] to-[#F0F4F8]",
  },
  {
    id: "sunny-patio",
    name: "Sunny Garden Patio",
    tagline: "Dappled morning light & crisp fresh air",
    vibeTag: "Bright & Energetic",
    bgClass: "bg-[#FFFBEB]",
    textColor: "#451A03",
    cardBg: "#FEFCE8",
    accentBg: "bg-[#FEF3C7]",
    accentText: "text-[#92400E]",
    accentBorder: "border-[#FDE68A]",
    overlayType: "sunlight",
    ambientTip: "Sparks optimistic brainstorming & energetic peer chats.",
    previewGradient: "from-[#78350F] via-[#F59E0B] to-[#FFFBEB]",
  },
  {
    id: "lofi-sunset",
    name: "Lo-Fi Sunset Lounge",
    tagline: "Warm twilight glow & relaxed chill beats",
    vibeTag: "Evening Casual",
    bgClass: "bg-[#FAF5FF]",
    textColor: "#3B0764",
    cardBg: "#FDF4FF",
    accentBg: "bg-[#F3E8FF]",
    accentText: "text-[#6B21A8]",
    accentBorder: "border-[#E9D5FF]",
    overlayType: "twilight",
    ambientTip: "Great for post-work casual catchups & creative chats.",
    previewGradient: "from-[#3B0764] via-[#9333EA] to-[#FAF5FF]",
  },
  {
    id: "matcha-garden",
    name: "Matcha Tea Garden",
    tagline: "Peaceful botanical serenity & grounded focus",
    vibeTag: "Peaceful & Grounded",
    bgClass: "bg-[#F2F7F2]",
    textColor: "#14361B",
    cardBg: "#F8FAF8",
    accentBg: "bg-[#DCFCE7]",
    accentText: "text-[#15803D]",
    accentBorder: "border-[#BBF7D0]",
    overlayType: "leaves",
    ambientTip: "Fosters open, authentic, non-pressured dialogues.",
    previewGradient: "from-[#14361B] via-[#16A34A] to-[#F2F7F2]",
  },
];

interface AtmosphereBuilderModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentThemeId: string;
  onSelectTheme: (theme: AtmosphereTheme) => void;
  showOverlayAnimation: boolean;
  onToggleOverlay: (enabled: boolean) => void;
}

export const AtmosphereBuilderModal: React.FC<AtmosphereBuilderModalProps> = ({
  isOpen,
  onClose,
  currentThemeId,
  onSelectTheme,
  showOverlayAnimation,
  onToggleOverlay,
}) => {
  if (!isOpen) return null;

  const getThemeIcon = (overlayType: string) => {
    switch (overlayType) {
      case "rain":
        return <CloudRain className="w-5 h-5 text-sky-600" />;
      case "sunlight":
        return <Sun className="w-5 h-5 text-amber-500" />;
      case "twilight":
        return <Moon className="w-5 h-5 text-purple-600" />;
      case "leaves":
        return <Leaf className="w-5 h-5 text-emerald-600" />;
      default:
        return <Coffee className="w-5 h-5 text-amber-800" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#2C1A11]/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-[#FFFDF9] border border-[#E5D9CC] rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-6 relative max-h-[90vh] overflow-y-auto shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E5D9CC] pb-5">
          <div className="space-y-1">
            <div className="text-[10px] uppercase tracking-[0.2em] font-extrabold text-[#B45309] bg-[#FEF3C7] px-3 py-0.5 rounded-full border border-[#FDE68A] w-fit flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#B45309]" />
              <span>Cozy Mood Engine</span>
            </div>
            <h2 className="font-serif font-black text-2xl sm:text-3xl text-[#2C1A11]">
              Atmosphere Builder
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-[#6B5344] hover:text-[#2C1A11] transition-colors cursor-pointer rounded-lg hover:bg-[#FAF6EE]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-xs text-[#6B5344] font-sans leading-relaxed">
          Transform your digital workspace. Choose a visual theme and gentle ambient overlay animation to match the mood of your coffee chat.
        </p>

        {/* Animation Toggle Switch */}
        <div className="bg-[#FAF6EE] p-4 rounded-2xl border border-[#E5D9CC] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[#FEF3C7] text-[#78350F] rounded-xl border border-[#FDE68A]">
              <Eye className="w-4 h-4" />
            </div>
            <div>
              <span className="text-xs font-bold text-[#2C1A11] block">
                Subtle Visual Overlay Effects
              </span>
              <span className="text-[10px] text-[#6B5344]">
                Raindrops, sunbeam shimmer, rising steam, or leaf drifts
              </span>
            </div>
          </div>
          <button
            onClick={() => onToggleOverlay(!showOverlayAnimation)}
            className={`px-4 py-2 text-[10px] font-extrabold uppercase tracking-wider rounded-xl transition-all cursor-pointer border ${
              showOverlayAnimation
                ? "bg-[#2C1A11] text-[#FFFDF9] border-[#2C1A11]"
                : "bg-white text-[#6B5344] border-[#E5D9CC] hover:border-[#2C1A11]"
            }`}
          >
            {showOverlayAnimation ? "Enabled" : "Disabled"}
          </button>
        </div>

        {/* Theme Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          {ATMOSPHERE_THEMES.map((theme) => {
            const isSelected = theme.id === currentThemeId;
            return (
              <button
                key={theme.id}
                onClick={() => onSelectTheme(theme)}
                className={`p-5 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between space-y-4 relative overflow-hidden ${
                  isSelected
                    ? "border-[#2C1A11] ring-2 ring-[#2C1A11]/10 bg-[#FFFDF9] shadow-md"
                    : "border-[#E5D9CC] bg-[#FAF6EE]/60 hover:border-[#2C1A11] hover:bg-[#FFFDF9]"
                }`}
              >
                {/* Decorative mini top gradient bar */}
                <div className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${theme.previewGradient}`} />

                <div className="space-y-2 pt-1">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="p-2 bg-white rounded-xl shadow-xs border border-[#E5D9CC]">
                        {getThemeIcon(theme.overlayType)}
                      </div>
                      <div>
                        <h3 className="font-serif font-bold text-base text-[#2C1A11]">
                          {theme.name}
                        </h3>
                        <span className={`text-[9px] uppercase tracking-wider font-extrabold px-2 py-0.5 rounded-md ${theme.accentBg} ${theme.accentText} ${theme.accentBorder} border`}>
                          {theme.vibeTag}
                        </span>
                      </div>
                    </div>

                    {isSelected && (
                      <span className="p-1.5 bg-[#2C1A11] text-[#FFFDF9] rounded-full shrink-0">
                        <Check className="w-3.5 h-3.5" />
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-[#6B5344] font-sans leading-relaxed pt-1">
                    {theme.tagline}
                  </p>
                </div>

                <div className="pt-2 border-t border-[#E5D9CC]/60 text-[10px] text-[#6B5344]/80 italic font-sans">
                  "{theme.ambientTip}"
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

/* Atmospheric Ambient Overlay Component rendered at top level */
export const AtmosphereOverlay: React.FC<{
  overlayType: AtmosphereTheme["overlayType"];
  enabled: boolean;
}> = ({ overlayType, enabled }) => {
  if (!enabled) return null;

  switch (overlayType) {
    case "rain":
      return (
        <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden opacity-40">
          <div className="absolute top-[5%] left-[10%] w-0.5 h-16 bg-sky-400/50 rounded-full animate-rain" style={{ animationDelay: "0s" }} />
          <div className="absolute top-[2%] left-[25%] w-0.5 h-20 bg-sky-400/60 rounded-full animate-rain" style={{ animationDelay: "0.8s" }} />
          <div className="absolute top-[10%] left-[45%] w-0.5 h-12 bg-sky-400/40 rounded-full animate-rain" style={{ animationDelay: "1.5s" }} />
          <div className="absolute top-[4%] left-[65%] w-0.5 h-24 bg-sky-400/50 rounded-full animate-rain" style={{ animationDelay: "0.4s" }} />
          <div className="absolute top-[8%] left-[85%] w-0.5 h-16 bg-sky-400/60 rounded-full animate-rain" style={{ animationDelay: "1.2s" }} />
        </div>
      );

    case "sunlight":
      return (
        <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
          <div className="absolute -top-32 -right-32 w-96 h-96 bg-amber-200/30 blur-3xl rounded-full animate-sun-glow" />
          <div className="absolute top-1/4 right-1/3 w-3 h-3 bg-amber-300/40 rounded-full blur-xs animate-sun-glow" style={{ animationDelay: "1s" }} />
          <div className="absolute top-1/2 left-1/4 w-4 h-4 bg-amber-200/30 rounded-full blur-xs animate-sun-glow" style={{ animationDelay: "3s" }} />
        </div>
      );

    case "steam":
      return (
        <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden opacity-30">
          <div className="absolute bottom-10 left-12 w-12 h-12 bg-amber-100/40 rounded-full blur-md animate-steam" style={{ animationDelay: "0s" }} />
          <div className="absolute bottom-8 right-16 w-16 h-16 bg-amber-200/30 rounded-full blur-lg animate-steam" style={{ animationDelay: "2s" }} />
        </div>
      );

    case "twilight":
      return (
        <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
          <div className="absolute top-10 left-1/3 w-72 h-72 bg-purple-300/20 blur-3xl rounded-full animate-twilight" />
          <div className="absolute bottom-20 right-10 w-2 h-2 bg-purple-400/50 rounded-full blur-2xs animate-twilight" style={{ animationDelay: "2s" }} />
        </div>
      );

    case "leaves":
      return (
        <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden opacity-40">
          <div className="absolute top-0 left-[15%] w-3 h-3 bg-emerald-500/30 rounded-tl-xl rounded-br-xl animate-leaf" style={{ animationDelay: "0s" }} />
          <div className="absolute top-0 left-[55%] w-4 h-4 bg-emerald-600/20 rounded-tl-xl rounded-br-xl animate-leaf" style={{ animationDelay: "3.5s" }} />
          <div className="absolute top-0 left-[80%] w-2.5 h-2.5 bg-emerald-400/30 rounded-tl-xl rounded-br-xl animate-leaf" style={{ animationDelay: "6s" }} />
        </div>
      );

    default:
      return null;
  }
};
