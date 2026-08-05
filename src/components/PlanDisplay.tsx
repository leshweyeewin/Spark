import React, { useState } from "react";
import { Coffee, Clock, Sparkles, CheckCircle2, Bookmark, Share2, Zap, Heart, MessageSquare, ChevronDown, ChevronUp, Copy, Check, Lightbulb, AlertTriangle, ArrowRight } from "lucide-react";
import { CoffeePlan, QuestionItem } from "../types";

interface PlanDisplayProps {
  plan: CoffeePlan;
  onSavePlan: (plan: CoffeePlan) => void;
  isSaved: boolean;
  onEnterPocketMode: (selectedQuestions: QuestionItem[]) => void;
  onOpenFollowupModal: () => void;
}

export const PlanDisplay: React.FC<PlanDisplayProps> = ({
  plan,
  onSavePlan,
  isSaved,
  onEnterPocketMode,
  onOpenFollowupModal,
}) => {
  const [selectedQuestionIds, setSelectedQuestionIds] = useState<string[]>(
    plan.questions.slice(0, 4).map((q) => q.id)
  );
  const [expandedWhyId, setExpandedWhyId] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string>("All");

  const toggleSelectQuestion = (id: string) => {
    if (selectedQuestionIds.includes(id)) {
      setSelectedQuestionIds(selectedQuestionIds.filter((qId) => qId !== id));
    } else {
      setSelectedQuestionIds([...selectedQuestionIds, id]);
    }
  };

  const categories = ["All", ...Array.from(new Set(plan.questions.map((q) => q.category)))];

  const filteredQuestions = activeCategoryFilter === "All"
    ? plan.questions
    : plan.questions.filter((q) => q.category === activeCategoryFilter);

  const handleCopyPlan = () => {
    const text = `☕ ${plan.chatTitle}
------------------------------------
${plan.cozySummary}

🧊 Icebreaker:
${plan.suggestedIcebreaker.coffeePrompt}
Opener: "${plan.suggestedIcebreaker.conversationOpener}"

⏳ Agenda (${plan.duration} Minutes):
${plan.agendaPhases
  .map(
    (p, i) =>
      `Phase ${i + 1}: ${p.title} (${p.durationMinutes}m)\n- ${p.description}\n- Goal: ${p.keyGoal}`
  )
  .join("\n\n")}

❓ Tailored Questions:
${plan.questions.map((q, i) => `${i + 1}. [${q.category}] ${q.question}`).join("\n")}

✨ Recommended Follow-Up Idea:
${plan.recommendedFollowupIdea}
`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleStartPocket = () => {
    const questionsToPass = plan.questions.filter((q) => selectedQuestionIds.includes(q.id));
    onEnterPocketMode(questionsToPass.length > 0 ? questionsToPass : plan.questions);
  };

  return (
    <div className="space-y-10 animate-fade-in">
      {/* Top Editorial Banner & Quick Controls */}
      <div className="bg-[#FFFDF9] border border-[#E5D9CC] rounded-2xl p-8 sm:p-10 space-y-8 relative shadow-xs">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 border-b border-[#E5D9CC] pb-8">
          <div className="space-y-3 max-w-2xl">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-[10px] uppercase tracking-[0.2em] font-extrabold text-[#B45309] border border-[#FDE68A] px-3 py-1 bg-[#FEF3C7] rounded-full">
                {plan.duration} Minute Coffee Plan
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#6B5344]">
                Vibe: {plan.vibe}
              </span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-serif font-black text-[#2C1A11] tracking-tight leading-none">
              {plan.chatTitle}
            </h1>
            <p className="text-sm text-[#6B5344] leading-relaxed font-sans">
              {plan.cozySummary}
            </p>
          </div>

          {/* Quick Action Toolbar */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => onSavePlan(plan)}
              className={`px-4 py-2.5 text-xs uppercase tracking-wider font-extrabold rounded-xl border transition-all cursor-pointer ${
                isSaved
                  ? "bg-[#2C1A11] text-[#FFFDF9] border-[#2C1A11]"
                  : "bg-[#FAF6EE] text-[#2C1A11] border-[#E5D9CC] hover:border-[#2C1A11]"
              }`}
            >
              <span className="flex items-center gap-2">
                <Bookmark className={`w-3.5 h-3.5 ${isSaved ? "fill-[#FDE68A] text-[#FDE68A]" : "text-[#B45309]"}`} />
                <span>{isSaved ? "Saved" : "Save Plan"}</span>
              </span>
            </button>

            <button
              onClick={handleCopyPlan}
              className="px-4 py-2.5 text-xs uppercase tracking-wider font-extrabold bg-[#FAF6EE] text-[#2C1A11] border border-[#E5D9CC] hover:border-[#2C1A11] rounded-xl flex items-center gap-2 transition-all cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-700" />
                  <span className="text-emerald-800">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-[#B45309]" />
                  <span>Copy Text</span>
                </>
              )}
            </button>

            <button
              onClick={handleStartPocket}
              className="px-6 py-2.5 text-xs uppercase tracking-widest font-black bg-[#D97706] hover:bg-[#B45309] text-white rounded-xl flex items-center gap-2 transition-all cursor-pointer shadow-xs"
            >
              <Zap className="w-3.5 h-3.5 text-[#FEF3C7]" />
              <span>Live Pocket Mode</span>
            </button>
          </div>
        </div>

        {/* Icebreaker Editorial Spotlight */}
        <div className="bg-[#FAF6EE] border border-[#E5D9CC] rounded-xl p-6 space-y-4">
          <div className="flex items-center gap-2 text-[#B45309] text-[10px] uppercase tracking-[0.2em] font-extrabold">
            <Sparkles className="w-3.5 h-3.5 text-[#B45309]" />
            <span>Curated Opening Icebreaker</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#FFFDF9] p-5 border border-[#E5D9CC] rounded-xl space-y-2">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#6B5344]">
                Coffee & Beverage Prompt
              </span>
              <p className="text-[#2C1A11] font-serif italic text-base leading-snug">
                "{plan.suggestedIcebreaker.coffeePrompt}"
              </p>
            </div>
            <div className="bg-[#FFFDF9] p-5 border border-[#E5D9CC] rounded-xl space-y-2">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#6B5344]">
                Natural Transition Opener
              </span>
              <p className="text-[#2C1A11] font-serif italic text-base leading-snug">
                "{plan.suggestedIcebreaker.conversationOpener}"
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Time-Phased Agenda Timeline */}
      <div className="bg-[#FFFDF9] border border-[#E5D9CC] rounded-2xl p-8 sm:p-10 space-y-6 shadow-xs">
        <div className="flex items-center justify-between border-b border-[#E5D9CC] pb-4">
          <h2 className="text-xl font-serif font-bold text-[#2C1A11] flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#B45309]" />
            <span>Agenda Roadmap</span>
          </h2>
          <span className="text-[10px] uppercase tracking-widest font-extrabold text-[#B45309] bg-[#FEF3C7] px-2.5 py-1 rounded-full border border-[#FDE68A]">
            {plan.duration} Minutes
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {plan.agendaPhases.map((phase, idx) => (
            <div
              key={idx}
              className="bg-[#FAF6EE] border border-[#E5D9CC] rounded-xl p-5 flex flex-col justify-between space-y-4 hover:border-[#2C1A11] transition-all"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-serif font-bold text-[#B45309]">
                    Phase 0{idx + 1}
                  </span>
                  <span className="text-[10px] uppercase font-extrabold tracking-wider bg-[#2C1A11] text-[#FFFDF9] px-2 py-0.5 rounded-md">
                    {phase.durationMinutes}m
                  </span>
                </div>
                <h3 className="font-serif font-bold text-lg text-[#2C1A11]">{phase.title}</h3>
                <p className="text-xs text-[#6B5344] leading-relaxed font-sans">{phase.description}</p>
              </div>

              <div className="pt-3 border-t border-[#E5D9CC]">
                <span className="text-[9px] uppercase tracking-widest font-extrabold text-[#B45309] block mb-1">
                  Key Goal
                </span>
                <p className="text-xs text-[#2C1A11] font-semibold">{phase.keyGoal}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Highlighted Dark Banner for Live Pocket Mode */}
      <div className="bg-[#2C1A11] text-[#FFFDF9] rounded-2xl p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 border border-[#2C1A11] shadow-sm">
        <div className="space-y-2 max-w-xl">
          <p className="text-[10px] uppercase tracking-[0.3em] text-[#FDE68A] font-extrabold">
            Interactive Cheat Sheet
          </p>
          <p className="text-xl sm:text-2xl font-serif italic leading-tight text-[#FAF6EE]">
            "A coffee chat is an exchange of energy disguised as an exchange of information."
          </p>
          <p className="text-xs text-[#E5D9CC] font-sans">
            Ready to meet? Launch Live Pocket Mode for quick, unobtrusive prompts on your mobile device.
          </p>
        </div>
        <button
          onClick={handleStartPocket}
          className="px-8 py-4 bg-[#D97706] hover:bg-[#B45309] text-white text-[10px] font-black uppercase tracking-widest rounded-xl flex items-center gap-2 cursor-pointer transition-colors shrink-0 shadow-sm"
        >
          <span>Launch Live Pocket</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Question Vault */}
      <div className="bg-[#FFFDF9] border border-[#E5D9CC] rounded-2xl p-8 sm:p-10 space-y-8 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E5D9CC] pb-4">
          <div>
            <h2 className="text-2xl font-serif font-bold text-[#2C1A11]">
              Tailored Question Vault
            </h2>
            <p className="text-xs text-[#6B5344] mt-1">
              Select questions to lock into your Live Pocket Mode cheat sheet!
            </p>
          </div>

          {/* Category Filter Chips */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategoryFilter(cat)}
                className={`px-3 py-1.5 text-[10px] uppercase tracking-wider font-extrabold rounded-lg transition-all cursor-pointer ${
                  activeCategoryFilter === cat
                    ? "bg-[#2C1A11] text-[#FFFDF9]"
                    : "bg-[#FAF6EE] text-[#6B5344] hover:text-[#2C1A11]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredQuestions.map((q) => {
            const isSelected = selectedQuestionIds.includes(q.id);
            const isWhyExpanded = expandedWhyId === q.id;

            return (
              <div
                key={q.id}
                className={`p-6 border rounded-xl transition-all flex flex-col justify-between space-y-4 ${
                  isSelected
                    ? "bg-[#FAF6EE] border-[#2C1A11] ring-1 ring-[#2C1A11]"
                    : "bg-[#FFFDF9] border-[#E5D9CC] hover:border-[#2C1A11]"
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-extrabold uppercase tracking-widest bg-[#2C1A11] text-[#FFFDF9] px-2 py-0.5 rounded-md">
                      {q.category}
                    </span>
                    <button
                      onClick={() => toggleSelectQuestion(q.id)}
                      className={`px-3 py-1 text-[10px] uppercase font-extrabold tracking-wider rounded-lg flex items-center gap-1 transition-all cursor-pointer border ${
                        isSelected
                          ? "bg-[#FEF3C7] text-[#78350F] border-[#FDE68A]"
                          : "bg-white text-[#2C1A11] border-[#E5D9CC] hover:border-[#2C1A11]"
                      }`}
                    >
                      <Heart className={`w-3 h-3 ${isSelected ? "fill-[#78350F] text-[#78350F]" : "text-[#B45309]"}`} />
                      <span>{isSelected ? "In Pocket" : "Add"}</span>
                    </button>
                  </div>

                  <p className="text-lg font-serif italic text-[#2C1A11] leading-snug">
                    "{q.question}"
                  </p>
                </div>

                {/* Why it works expander */}
                <div className="pt-3 border-t border-[#E5D9CC]">
                  <button
                    onClick={() => setExpandedWhyId(isWhyExpanded ? null : q.id)}
                    className="text-[10px] uppercase tracking-wider text-[#B45309] font-extrabold flex items-center gap-1.5 cursor-pointer hover:underline"
                  >
                    <Lightbulb className="w-3.5 h-3.5 text-[#B45309]" />
                    <span>Why this question works</span>
                    {isWhyExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                  </button>

                  {isWhyExpanded && (
                    <p className="text-xs text-[#2C1A11] bg-white p-3 border border-[#E5D9CC] rounded-lg mt-2 leading-relaxed animate-fade-in font-sans">
                      {q.whyItWorks}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Do's & Don'ts and Follow-Up Recommendation */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Do's & Don'ts */}
        <div className="md:col-span-2 bg-[#FFFDF9] border border-[#E5D9CC] rounded-2xl p-8 space-y-6 shadow-xs">
          <h2 className="text-xl font-serif font-bold text-[#2C1A11] flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#B45309]" />
            <span>Coffee Etiquette: Do's & Avoids</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs">
            {/* Do's */}
            <div className="bg-[#FAF6EE] border border-[#E5D9CC] rounded-xl p-5 space-y-3">
              <span className="font-extrabold text-[#2C1A11] block uppercase tracking-wider text-[10px] border-b border-[#E5D9CC] pb-2">
                Recommended Practices
              </span>
              <ul className="space-y-2 text-[#6B5344] font-sans">
                {plan.dosAndDonts.dos.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-[#B45309] font-extrabold">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Don'ts */}
            <div className="bg-[#FAF6EE] border border-[#E5D9CC] rounded-xl p-5 space-y-3">
              <span className="font-extrabold text-[#2C1A11] block uppercase tracking-wider text-[10px] border-b border-[#E5D9CC] pb-2">
                Things to Avoid
              </span>
              <ul className="space-y-2 text-[#6B5344] font-sans">
                {plan.dosAndDonts.donts.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-amber-800 font-extrabold">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Post-Coffee Follow up Hook */}
        <div className="bg-[#FFFDF9] border border-[#E5D9CC] rounded-2xl p-8 space-y-6 flex flex-col justify-between shadow-xs">
          <div className="space-y-4">
            <div className="text-[10px] uppercase tracking-[0.2em] font-extrabold text-[#B45309]">
              Next Step Idea
            </div>
            <h3 className="font-serif font-bold text-2xl text-[#2C1A11] leading-snug">
              Follow-Up Strategy
            </h3>
            <p className="text-xs text-[#6B5344] leading-relaxed italic font-serif">
              "{plan.recommendedFollowupIdea}"
            </p>
          </div>

          <button
            onClick={onOpenFollowupModal}
            className="w-full py-4 bg-[#2C1A11] hover:bg-[#3D2619] text-[#FFFDF9] text-[10px] uppercase tracking-widest font-black rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xs"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#FDE68A]" />
            <span>Draft Thank-You Note</span>
          </button>
        </div>
      </div>
    </div>
  );
};
