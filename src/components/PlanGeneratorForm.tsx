import React, { useState } from "react";
import { Coffee, Sparkles, Clock, Compass, Users, Zap, GraduationCap, ChevronRight, HeartHandshake, HelpCircle } from "lucide-react";
import { PRESET_SCENARIOS } from "../data/presets";
import { CoffeePlanRequest } from "../server/api";
import { PresetScenario } from "../types";

interface PlanGeneratorFormProps {
  onGenerate: (data: CoffeePlanRequest) => void;
  isLoading: boolean;
  onNavigateToTopics?: () => void;
  onOpenGuide?: () => void;
}

const ICON_MAP: Record<string, React.ReactNode> = {
  Compass: <Compass className="w-4 h-4 text-[#B45309]" />,
  Sparkles: <Sparkles className="w-4 h-4 text-[#B45309]" />,
  GraduationCap: <GraduationCap className="w-4 h-4 text-[#B45309]" />,
  Users: <Users className="w-4 h-4 text-[#B45309]" />,
  Zap: <Zap className="w-4 h-4 text-[#B45309]" />,
  Coffee: <Coffee className="w-4 h-4 text-[#B45309]" />,
};

export const PlanGeneratorForm: React.FC<PlanGeneratorFormProps> = ({
  onGenerate,
  isLoading,
  onNavigateToTopics,
  onOpenGuide,
}) => {
  const [selectedPresetId, setSelectedPresetId] = useState<string | null>(null);
  const [personRole, setPersonRole] = useState("Product Manager / Senior Director");
  const [goal, setGoal] = useState("Learn about their career path and get honest transition advice");
  const [duration, setDuration] = useState<number>(30);
  const [vibe, setVibe] = useState("Warm & Casual");
  const [companyOrIndustry, setCompanyOrIndustry] = useState("");
  const [topics, setTopics] = useState("");

  const handleSelectPreset = (preset: PresetScenario) => {
    setSelectedPresetId(preset.id);
    setPersonRole(preset.role);
    setGoal(preset.goal);
    setDuration(preset.duration);
    setVibe(preset.vibe);
    setTopics(preset.topics);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onGenerate({
      personRole,
      goal,
      duration,
      vibe,
      companyOrIndustry,
      topics,
    });
  };

  return (
    <div className="space-y-10">
      {/* Editorial Hero Welcome Banner - Cozy Latte & Amber */}
      <div className="bg-[#FFFDF9] border border-[#E5D9CC] rounded-2xl p-6 sm:p-8 md:p-10 lg:p-12 space-y-6 relative overflow-hidden shadow-xs">
        <div className="max-w-2xl space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] font-extrabold text-[#B45309] bg-[#FEF3C7] border border-[#FDE68A] px-3 py-1 rounded-full">
              <Coffee className="w-3.5 h-3.5 text-[#B45309]" />
              <span>The Cozy Coffee Chat Helper</span>
            </div>

            {onOpenGuide && (
              <button
                type="button"
                onClick={onOpenGuide}
                className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-wider font-extrabold text-[#2C1A11] bg-[#FAF6EE] hover:bg-[#FEF3C7] border border-[#E5D9CC] hover:border-[#FDE68A] px-3 py-1 rounded-full transition-all cursor-pointer shadow-2xs"
              >
                <HelpCircle className="w-3.5 h-3.5 text-[#B45309]" />
                <span>How Spark Works (4 Steps)</span>
              </button>
            )}
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-black leading-[1.05] tracking-tight text-[#2C1A11]">
            Turn small talk into <span className="italic font-light text-[#B45309]">inspiring dialogue.</span>
          </h1>
          <p className="text-[#6B5344] text-sm sm:text-base leading-relaxed font-sans">
            Craft a bespoke, time-phased conversation roadmap complete with icebreakers, insightful questions, and warm coffee chat etiquette notes in seconds.
          </p>
        </div>
      </div>

      {/* Quick Scenario Presets */}
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-[#E5D9CC] pb-3">
          <h2 className="text-[11px] uppercase tracking-widest font-extrabold text-[#2C1A11]">
            Choose a Coffee Chat Scenario
          </h2>
          <span className="text-[10px] uppercase tracking-wider text-[#B45309] font-bold">Presets</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {PRESET_SCENARIOS.map((preset) => {
            const isSelected = selectedPresetId === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => handleSelectPreset(preset)}
                className={`p-5 text-left border rounded-xl transition-all cursor-pointer flex flex-col justify-between space-y-3 shadow-xs ${
                  isSelected
                    ? "bg-[#2C1A11] text-[#FFFDF9] border-[#2C1A11] ring-2 ring-[#D97706]/40"
                    : "bg-[#FFFDF9] text-[#2C1A11] border-[#E5D9CC] hover:border-[#2C1A11]"
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className={`p-2 rounded-lg ${isSelected ? "bg-[#3D2619]" : "bg-[#FAF6EE]"}`}>
                    {ICON_MAP[preset.iconName] || <Coffee className="w-4 h-4 text-[#B45309]" />}
                  </div>
                  <span
                    className={`text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-md ${
                      isSelected
                        ? "bg-[#FEF3C7] text-[#78350F]"
                        : "bg-[#FAF6EE] text-[#6B5344]"
                    }`}
                  >
                    {preset.duration}m
                  </span>
                </div>

                <div>
                  <h3 className={`font-serif font-bold text-base ${isSelected ? "text-[#FFFDF9]" : "text-[#2C1A11]"}`}>
                    {preset.title}
                  </h3>
                  <p className={`text-xs mt-1 line-clamp-2 ${isSelected ? "text-[#E5D9CC]" : "text-[#6B5344]"}`}>
                    {preset.tagline}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Detailed Form */}
      <form onSubmit={handleSubmit} className="bg-[#FFFDF9] border border-[#E5D9CC] rounded-2xl p-8 sm:p-10 space-y-8 shadow-xs">
        <div className="border-b border-[#E5D9CC] pb-4 flex items-center justify-between">
          <h2 className="text-2xl font-serif font-bold text-[#2C1A11]">
            Customize Meeting Parameters
          </h2>
          <span className="text-[10px] uppercase tracking-widest text-[#B45309] font-extrabold bg-[#FEF3C7] px-2.5 py-1 rounded-full border border-[#FDE68A]">
            Tailored AI Engine
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Who are you meeting? */}
          <div className="space-y-2">
            <label className="block text-xs uppercase tracking-wider font-extrabold text-[#2C1A11]">
              Who are you meeting? <span className="text-amber-700">*</span>
            </label>
            <input
              type="text"
              required
              value={personRole}
              onChange={(e) => setPersonRole(e.target.value)}
              placeholder="e.g. Senior Director of Product, Alumni, Engineering Lead"
              className="w-full px-4 py-3 border border-[#E5D9CC] rounded-xl bg-[#FAF6EE] text-[#2C1A11] focus:outline-none focus:border-[#2C1A11] focus:bg-white text-sm placeholder:text-[#6B5344]/50 transition-all font-sans"
            />
            <p className="text-[11px] text-[#6B5344]">Mention their role or seniority level.</p>
          </div>

          {/* Company or Industry */}
          <div className="space-y-2">
            <label className="block text-xs uppercase tracking-wider font-extrabold text-[#2C1A11]">
              Company or Industry <span className="text-[#6B5344] font-normal">(Optional)</span>
            </label>
            <input
              type="text"
              value={companyOrIndustry}
              onChange={(e) => setCompanyOrIndustry(e.target.value)}
              placeholder="e.g. Google, Fintech, Early-stage AI startup"
              className="w-full px-4 py-3 border border-[#E5D9CC] rounded-xl bg-[#FAF6EE] text-[#2C1A11] focus:outline-none focus:border-[#2C1A11] focus:bg-white text-sm placeholder:text-[#6B5344]/50 transition-all font-sans"
            />
            <p className="text-[11px] text-[#6B5344]">Helps ground questions in their domain context.</p>
          </div>

          {/* Main Goal */}
          <div className="space-y-2 md:col-span-2">
            <label className="block text-xs uppercase tracking-wider font-extrabold text-[#2C1A11]">
              Primary Meeting Goal <span className="text-amber-700">*</span>
            </label>
            <input
              type="text"
              required
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              placeholder="e.g. Career transition advice, learn about their team culture, first 1-on-1 setup"
              className="w-full px-4 py-3 border border-[#E5D9CC] rounded-xl bg-[#FAF6EE] text-[#2C1A11] focus:outline-none focus:border-[#2C1A11] focus:bg-white text-sm placeholder:text-[#6B5344]/50 transition-all font-sans"
            />
          </div>

          {/* Duration */}
          <div className="space-y-2">
            <label className="block text-xs uppercase tracking-wider font-extrabold text-[#2C1A11] flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#B45309]" />
              <span>Chat Duration</span>
            </label>
            <div className="grid grid-cols-4 gap-2">
              {[15, 30, 45, 60].map((mins) => (
                <button
                  key={mins}
                  type="button"
                  onClick={() => setDuration(mins)}
                  className={`py-2 px-3 text-xs font-extrabold border rounded-xl transition-all cursor-pointer text-center ${
                    duration === mins
                      ? "bg-[#2C1A11] text-[#FFFDF9] border-[#2C1A11]"
                      : "bg-[#FAF6EE] text-[#2C1A11] border-[#E5D9CC] hover:border-[#2C1A11]"
                  }`}
                >
                  {mins} min
                </button>
              ))}
            </div>
          </div>

          {/* Vibe / Atmosphere */}
          <div className="space-y-2">
            <label className="block text-xs uppercase tracking-wider font-extrabold text-[#2C1A11]">
              Desired Atmosphere / Vibe
            </label>
            <select
              value={vibe}
              onChange={(e) => setVibe(e.target.value)}
              className="w-full px-4 py-3 border border-[#E5D9CC] rounded-xl bg-[#FAF6EE] text-[#2C1A11] focus:outline-none focus:border-[#2C1A11] focus:bg-white text-sm cursor-pointer font-sans"
            >
              <option value="Warm & Casual">Warm & Casual (Friendly, approachable, easy-going)</option>
              <option value="Deep & Reflective">Deep & Reflective (Thoughtful questions, storytelling)</option>
              <option value="Energetic & Direct">Energetic & Direct (Action-oriented, fast-paced)</option>
              <option value="Structured & Professional">Structured & Professional (Focused, clear agenda)</option>
            </select>
          </div>

          {/* Specific Topics */}
          <div className="space-y-2 md:col-span-2">
            <div className="flex items-center justify-between">
              <label className="block text-xs uppercase tracking-wider font-extrabold text-[#2C1A11]">
                Specific Topics or Questions to Include <span className="text-[#6B5344] font-normal">(Optional)</span>
              </label>
              {onNavigateToTopics && (
                <button
                  type="button"
                  onClick={onNavigateToTopics}
                  className="text-[10px] uppercase font-bold text-[#B45309] hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <Sparkles className="w-3 h-3 text-[#B45309]" />
                  <span>Explore Topic Spark Ideas →</span>
                </button>
              )}
            </div>
            <input
              type="text"
              value={topics}
              onChange={(e) => setTopics(e.target.value)}
              placeholder="e.g. Work-life balance, moving from IC to Manager, AI product design"
              className="w-full px-4 py-3 border border-[#E5D9CC] rounded-xl bg-[#FAF6EE] text-[#2C1A11] focus:outline-none focus:border-[#2C1A11] focus:bg-white text-sm placeholder:text-[#6B5344]/50 transition-all font-sans"
            />
          </div>
        </div>

        {/* Submit Action */}
        <div className="pt-4 flex justify-end border-t border-[#E5D9CC]">
          <button
            type="submit"
            disabled={isLoading}
            className="w-full sm:w-auto px-10 py-4 bg-[#2C1A11] hover:bg-[#3D2619] text-[#FFFDF9] text-xs uppercase tracking-widest font-black rounded-xl transition-all flex items-center justify-center gap-3 cursor-pointer disabled:opacity-50 shadow-sm"
          >
            {isLoading ? (
              <>
                <div className="w-4 h-4 border-2 border-[#FEF3C7] border-t-transparent rounded-full animate-spin"></div>
                <span>Curating Coffee Chat Plan...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-[#FDE68A]" />
                <span>Generate Coffee Plan</span>
                <ChevronRight className="w-4 h-4 text-[#E5D9CC]" />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};
