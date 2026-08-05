import React, { useState } from "react";
import { Lightbulb, Sparkles, Copy, Check, Search, Plus, Heart, Compass, RefreshCw, Zap, MessageSquare } from "lucide-react";
import { TopicSuggestion, CoffeePlan, QuestionItem } from "../types";
import { TOPIC_STARTERS } from "../data/presets";

interface TopicSuggestionsProps {
  activePlan: CoffeePlan | null;
  onAddToPocket: (question: QuestionItem) => void;
  pocketQuestionIds: string[];
}

export const TopicSuggestions: React.FC<TopicSuggestionsProps> = ({
  activePlan,
  onAddToPocket,
  pocketQuestionIds,
}) => {
  const [userInterests, setUserInterests] = useState("");
  const [useChatContext, setUseChatContext] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  
  const [generatedTopics, setGeneratedTopics] = useState<TopicSuggestion[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Combine curated starters with generated topics
  const allSuggestions: TopicSuggestion[] = [...TOPIC_STARTERS, ...generatedTopics];

  const categories = ["All", "Hobbies & Passions", "Recent Experiences", "Lighthearted Hypotheticals", "AI Generated"];

  const handleGenerateTopics = async () => {
    setIsGenerating(true);
    try {
      const chatContextString = useChatContext && activePlan
        ? `Coffee chat with ${activePlan.personRole} about ${activePlan.goal} (${activePlan.vibe} vibe)`
        : "";

      const response = await fetch("/api/generate-topics", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          interests: userInterests,
          chatContext: chatContextString,
        }),
      });

      if (response.ok) {
        const topics: TopicSuggestion[] = await response.json();
        setGeneratedTopics(topics);
      }
    } catch (err) {
      console.error("Error generating topics:", err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = (topic: TopicSuggestion) => {
    navigator.clipboard.writeText(`"${topic.starter}"\n\nFollow-up: "${topic.followupQuestion || ''}"`);
    setCopiedId(topic.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleSaveToPocket = (topic: TopicSuggestion) => {
    const qItem: QuestionItem = {
      id: topic.id,
      question: topic.starter,
      category: topic.category === "Hobbies & Passions" ? "Icebreaker" : topic.category === "Lighthearted Hypotheticals" ? "Creative Curveball" : "Career Story",
      whyItWorks: topic.whyItSparks,
      phaseIndex: 1
    };
    onAddToPocket(qItem);
  };

  const filteredSuggestions = allSuggestions.filter((item) => {
    const matchesCategory =
      selectedCategory === "All" ||
      (selectedCategory === "AI Generated" && item.source === "generated") ||
      item.category === selectedCategory;

    const matchesSearch =
      item.starter.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.tags && item.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase())));

    return matchesCategory && matchesSearch;
  });

  const presetInterests = [
    "Specialty Coffee & Roasting",
    "AI & Future Tech",
    "Film Photography",
    "Urban Planning & Travel",
    "Indie Music & Podcasts",
    "Philosophy & Books",
    "Product & Design Craft"
  ];

  return (
    <div className="space-y-8 max-w-5xl mx-auto animate-fade-in">
      {/* Editorial Header & Dynamic Generator Box */}
      <div className="bg-[#FFFDF9] border border-[#E5D9CC] rounded-2xl p-8 sm:p-10 space-y-8 relative shadow-xs">
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#B45309] bg-[#FEF3C7] px-3 py-1 rounded-full border border-[#FDE68A] w-fit">
            <Lightbulb className="w-3.5 h-3.5 text-[#B45309]" />
            <span>Dynamic Topic Engine</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-serif font-black text-[#2C1A11] tracking-tight leading-none">
            Topic Suggestions & Conversation Starters
          </h1>
          <p className="text-sm text-[#6B5344] max-w-2xl leading-relaxed font-sans">
            Sparks meaningful, non-transactional dialogue tailored to your personal interests, hobbies, or the context of your coffee chat.
          </p>
        </div>

        {/* Generator Controls */}
        <div className="bg-[#FAF6EE] border border-[#E5D9CC] rounded-2xl p-6 space-y-5">
          <div className="space-y-2">
            <label className="block text-[10px] uppercase tracking-wider font-extrabold text-[#2C1A11]">
              Your Hobbies, Passions & Topics
            </label>
            <input
              type="text"
              value={userInterests}
              onChange={(e) => setUserInterests(e.target.value)}
              placeholder="e.g. Specialty espresso, sci-fi novels, outdoor hiking, design systems, urban architecture..."
              className="w-full p-4 border border-[#E5D9CC] rounded-xl bg-white text-xs text-[#2C1A11] focus:outline-none focus:border-[#2C1A11] placeholder:text-[#6B5344]/50 font-sans transition-all"
            />
          </div>

          {/* Preset Quick Interest Chips */}
          <div className="space-y-2">
            <span className="text-[9px] uppercase tracking-widest font-extrabold text-[#6B5344] block">
              Quick Interest Ideas
            </span>
            <div className="flex flex-wrap gap-2">
              {presetInterests.map((interest) => (
                <button
                  key={interest}
                  onClick={() => {
                    if (userInterests.includes(interest)) return;
                    setUserInterests((prev) => (prev ? `${prev}, ${interest}` : interest));
                  }}
                  className="px-3 py-1 bg-white border border-[#E5D9CC] hover:border-[#2C1A11] rounded-lg text-[10px] text-[#2C1A11] font-bold transition-colors cursor-pointer"
                >
                  + {interest}
                </button>
              ))}
            </div>
          </div>

          {/* Current Chat Context Switch */}
          {activePlan && (
            <div className="pt-2 border-t border-[#E5D9CC] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="chatContextCheck"
                  checked={useChatContext}
                  onChange={(e) => setUseChatContext(e.target.checked)}
                  className="w-4 h-4 accent-[#B45309] cursor-pointer rounded"
                />
                <label htmlFor="chatContextCheck" className="text-xs text-[#2C1A11] font-medium cursor-pointer">
                  Blend with Active Plan: <span className="font-bold">{activePlan.personRole}</span> ({activePlan.vibe})
                </label>
              </div>
              <span className="text-[10px] text-[#B45309] uppercase tracking-wider font-extrabold hidden sm:inline">
                Context Loaded
              </span>
            </div>
          )}

          <div className="pt-2">
            <button
              onClick={handleGenerateTopics}
              disabled={isGenerating}
              className="w-full py-4 bg-[#2C1A11] hover:bg-[#3D2619] text-[#FFFDF9] text-[10px] font-black uppercase tracking-widest rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50 shadow-xs"
            >
              {isGenerating ? (
                <>
                  <div className="w-3.5 h-3.5 border-2 border-[#FDE68A] border-t-transparent rounded-full animate-spin"></div>
                  <span>Generating Tailored Topics...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-3.5 h-3.5 text-[#FDE68A]" />
                  <span>Generate AI Topic Suggestions</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Vault Filtering & Search Bar */}
      <div className="bg-[#FFFDF9] border border-[#E5D9CC] rounded-2xl p-6 space-y-6 shadow-xs">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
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

          {/* Search Box */}
          <div className="relative w-full sm:w-64">
            <Search className="w-3.5 h-3.5 text-[#6B5344] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search starters or tags..."
              className="w-full pl-9 pr-4 py-2 border border-[#E5D9CC] rounded-xl bg-[#FAF6EE] text-xs text-[#2C1A11] focus:outline-none focus:border-[#2C1A11] focus:bg-white placeholder:text-[#6B5344]/50 font-sans transition-all"
            />
          </div>
        </div>

        {/* Display Counter */}
        <div className="flex items-center justify-between text-xs text-[#6B5344] border-t border-[#E5D9CC] pt-4 font-sans">
          <span>
            Showing <strong className="text-[#2C1A11]">{filteredSuggestions.length}</strong> conversation starters & topics
          </span>
          <span className="text-[10px] uppercase tracking-wider text-[#B45309] font-extrabold">
            10 Curated Starters + Custom AI Topics
          </span>
        </div>
      </div>

      {/* Starters & Topics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredSuggestions.map((item) => {
          const isPocketAdded = pocketQuestionIds.includes(item.id);

          return (
            <div
              key={item.id}
              className={`p-6 border rounded-2xl transition-all flex flex-col justify-between space-y-6 shadow-xs ${
                item.source === "generated"
                  ? "bg-[#FEF3C7]/40 border-[#FDE68A]"
                  : "bg-[#FFFDF9] border-[#E5D9CC] hover:border-[#2C1A11]"
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] font-extrabold uppercase tracking-widest bg-[#2C1A11] text-[#FFFDF9] px-2 py-0.5 rounded-md">
                      {item.category}
                    </span>
                    {item.source === "generated" && (
                      <span className="text-[9px] font-extrabold uppercase tracking-widest bg-[#FEF3C7] text-[#78350F] px-2 py-0.5 rounded-md border border-[#FDE68A] flex items-center gap-1">
                        <Sparkles className="w-2.5 h-2.5" /> AI Generated
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleSaveToPocket(item)}
                      className={`px-2.5 py-1 text-[10px] uppercase font-extrabold tracking-wider rounded-lg flex items-center gap-1 transition-all cursor-pointer border ${
                        isPocketAdded
                          ? "bg-[#B45309] text-white border-[#B45309]"
                          : "bg-[#FAF6EE] text-[#2C1A11] border-[#E5D9CC] hover:border-[#2C1A11]"
                      }`}
                      title="Add to Live Pocket Mode cheat sheet"
                    >
                      <Heart className={`w-3 h-3 ${isPocketAdded ? "fill-white" : ""}`} />
                      <span>{isPocketAdded ? "In Pocket" : "Pocket"}</span>
                    </button>

                    <button
                      onClick={() => handleCopy(item)}
                      className="px-2.5 py-1 bg-[#FAF6EE] border border-[#E5D9CC] text-[#2C1A11] hover:border-[#2C1A11] rounded-lg transition-all cursor-pointer flex items-center gap-1 text-[10px] uppercase font-extrabold tracking-wider"
                      title="Copy starter question"
                    >
                      {copiedId === item.id ? (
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
                </div>

                <div className="space-y-2">
                  <h3 className="font-serif font-bold text-xl text-[#2C1A11] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-lg font-serif italic text-[#2C1A11]/90 leading-snug">
                    "{item.starter}"
                  </p>
                </div>

                {item.followupQuestion && (
                  <div className="bg-[#FAF6EE] p-3 border border-[#E5D9CC] rounded-xl space-y-1">
                    <span className="text-[9px] uppercase tracking-widest font-extrabold text-[#B45309]">
                      Follow-up angle
                    </span>
                    <p className="text-xs text-[#6B5344] font-sans italic">
                      "{item.followupQuestion}"
                    </p>
                  </div>
                )}
              </div>

              {/* Bottom Why It Sparks Banner */}
              <div className="p-4 bg-[#FAF6EE] border border-[#E5D9CC] rounded-xl text-xs text-[#6B5344] font-sans space-y-1">
                <span className="text-[9px] uppercase tracking-widest font-extrabold text-[#2C1A11]/60 block">
                  Why this topic sparks
                </span>
                <p className="leading-relaxed">{item.whyItSparks}</p>
                {item.tags && (
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {item.tags.map((tag) => (
                      <span key={tag} className="text-[9px] uppercase font-bold bg-white px-2 py-0.5 border border-[#E5D9CC] rounded-md text-[#6B5344]">
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
