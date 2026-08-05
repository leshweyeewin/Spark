import React, { useState } from "react";
import { BookOpen, Coffee, Copy, Check, Search, Sparkles } from "lucide-react";
import { ICEBREAKER_BANK } from "../data/presets";
import { IcebreakerCard } from "../types";

export const IcebreakerBank: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const categories = ["All", "Coffee & Rituals", "Passions & Curiosity", "Career Pivots", "Light Hearted"];

  const filteredIcebreakers = ICEBREAKER_BANK.filter((card) => {
    const matchesCategory = selectedCategory === "All" || card.category === selectedCategory;
    const matchesSearch =
      card.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      card.whyItWorks.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleCopy = (card: IcebreakerCard) => {
    navigator.clipboard.writeText(card.question);
    setCopiedId(card.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto animate-fade-in">
      {/* Header */}
      <div className="bg-[#FFFDF9] border border-[#E5D9CC] rounded-2xl p-8 sm:p-10 space-y-6 shadow-xs">
        <div className="flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#B45309] bg-[#FEF3C7] px-3 py-1 rounded-full border border-[#FDE68A] w-fit">
          <BookOpen className="w-3.5 h-3.5 text-[#B45309]" />
          <span>Curated Icebreaker Vault</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-serif font-black text-[#2C1A11] tracking-tight leading-none">
          Icebreakers for Every Coffee Chat Vibe
        </h1>
        <p className="text-sm text-[#6B5344] max-w-2xl leading-relaxed font-sans">
          Never run out of natural openers. Browse curated icebreakers engineered to foster authentic rapport and warm conversation flow.
        </p>

        {/* Filter & Search Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-[#E5D9CC]">
          {/* Category Chips */}
          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 text-[10px] uppercase tracking-wider font-extrabold rounded-lg transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-[#2C1A11] text-[#FFFDF9]"
                    : "bg-[#FAF6EE] text-[#6B5344] hover:text-[#2C1A11]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full sm:w-64">
            <Search className="w-3.5 h-3.5 text-[#6B5344] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search icebreakers..."
              className="w-full pl-9 pr-4 py-2 border border-[#E5D9CC] rounded-xl bg-[#FAF6EE] text-xs text-[#2C1A11] focus:outline-none focus:border-[#2C1A11] focus:bg-white placeholder:text-[#6B5344]/50 font-sans transition-all"
            />
          </div>
        </div>
      </div>

      {/* Grid of Icebreakers */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredIcebreakers.map((card) => (
          <div
            key={card.id}
            className="bg-[#FFFDF9] border border-[#E5D9CC] hover:border-[#2C1A11] rounded-2xl p-6 flex flex-col justify-between space-y-6 transition-all shadow-xs"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-extrabold uppercase tracking-widest bg-[#2C1A11] text-[#FFFDF9] px-2 py-0.5 rounded-md">
                  {card.category}
                </span>

                <button
                  onClick={() => handleCopy(card)}
                  className="px-3 py-1 bg-[#FAF6EE] border border-[#E5D9CC] text-[#2C1A11] hover:border-[#2C1A11] rounded-lg transition-all cursor-pointer flex items-center gap-1.5 text-[10px] uppercase tracking-wider font-extrabold"
                  title="Copy question"
                >
                  {copiedId === card.id ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-700" />
                      <span className="text-emerald-800">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3 text-[#B45309]" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <p className="text-xl font-serif italic text-[#2C1A11] leading-snug">
                "{card.question}"
              </p>
            </div>

            <div className="p-4 bg-[#FAF6EE] border border-[#E5D9CC] rounded-xl text-xs text-[#6B5344] font-sans space-y-1">
              <span className="text-[9px] uppercase tracking-widest font-extrabold text-[#B45309] block">
                Why it works
              </span>
              <p className="leading-relaxed">{card.whyItWorks}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
