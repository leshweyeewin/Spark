import React, { useState } from "react";
import { X, Sparkles, Zap, Mic, Target, ArrowRight, CheckCircle2, HelpCircle, Coffee, Compass, BookOpen } from "lucide-react";

interface OnboardingGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  onStartPlanning?: () => void;
}

export const OnboardingGuideModal: React.FC<OnboardingGuideModalProps> = ({
  isOpen,
  onClose,
  onStartPlanning,
}) => {
  const [activeStep, setActiveStep] = useState<number>(0);

  if (!isOpen) return null;

  const steps = [
    {
      stepNumber: "01",
      title: "1-Click Coffee Plan Builder",
      icon: <Sparkles className="w-6 h-6 text-[#B45309]" />,
      tag: "Step 1: Before Your Chat",
      summary: "Pick who you're meeting (e.g. Founder, Mentor, New Manager) and how long you have (20m, 30m, 45m).",
      details: [
        "Spark instantly generates a structured time agenda (0-5m Icebreaker, 5-20m Core Questions, 20-30m Wrap-up).",
        "Includes personalized question suggestions categorized by career advice, company culture, or tactical tips.",
        "Save your plan for later or launch live in 1 click.",
      ],
      tip: "💡 Tip: Browse the 'Topic Spark' or 'Icebreakers' tab if you just need quick conversation prompts!",
    },
    {
      stepNumber: "02",
      title: "Live Pocket Mode & Zen Focus",
      icon: <Zap className="w-6 h-6 text-[#B45309]" />,
      tag: "Step 2: During Your Chat",
      summary: "Keep your conversation smooth and on time without staring at awkward notes.",
      details: [
        "Features a cozy coffee chat timer (countdown or stopwatch) to keep you mindful of time.",
        "Check off questions as you ask them during the meeting.",
        "Toggle 'Zen Focus Mode' for a clean, distraction-free view showing only the timer and current question.",
      ],
      tip: "☕ Tip: Switch conversation tips anytime during your chat for fresh inspiration.",
    },
    {
      stepNumber: "03",
      title: "Floating Scratchpad & Voice Dictation",
      icon: <Mic className="w-6 h-6 text-[#B45309]" />,
      tag: "Step 3: Hands-Free Notes",
      summary: "Jot or dictate key book recommendations, contacts, or takeaways effortlessly.",
      details: [
        "Click the bottom-right 'Scratchpad' button anytime.",
        "Use hands-free Web Speech voice dictation to speak your notes directly into the app.",
        "Click 'Draft Note' to convert your scratchpad items into a polished follow-up message.",
      ],
      tip: "🎙️ Tip: Speak key names or book titles during your chat so you never forget them.",
    },
    {
      stepNumber: "04",
      title: "Networking Goals & Follow-Up Generator",
      icon: <Target className="w-6 h-6 text-[#B45309]" />,
      tag: "Step 4: After Your Chat",
      summary: "Log your meeting, send a personalized thank-you note, and track your monthly networking goal.",
      details: [
        "Generate a tailored follow-up email/LinkedIn message based on your chat notes in seconds.",
        "Set a monthly target (e.g., 5 coffee chats/month) in the History tab.",
        "Unlock goal achievements and celebrate your networking momentum with visual celebrations!",
      ],
      tip: "🎯 Tip: Consistent small chats build strong long-term professional relationships.",
    },
  ];

  const current = steps[activeStep];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2C1A11]/60 backdrop-blur-xs animate-fade-in font-sans">
      <div className="bg-[#FFFDF9] border border-[#2C1A11] rounded-3xl w-full max-w-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="bg-[#2C1A11] text-[#FFFDF9] p-5 sm:p-6 flex items-center justify-between border-b border-[#4A3020]">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[#FEF3C7] text-[#78350F] rounded-xl border border-[#FDE68A]">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-serif font-black text-lg sm:text-xl text-[#FFFDF9]">
                How to Use Spark in 4 Easy Steps
              </h2>
              <span className="text-[10px] uppercase tracking-widest text-[#FDE68A] block font-extrabold">
                Your Complete Coffee Chat & Networking Workflow
              </span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-[#E5D9CC] hover:text-white hover:bg-[#3D2619] rounded-xl transition-colors cursor-pointer"
            title="Close Guide"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Navigation Tabs */}
        <div className="bg-[#FAF6EE] border-b border-[#E5D9CC] p-3 flex items-center justify-between gap-1 sm:gap-2 overflow-x-auto">
          {steps.map((s, idx) => {
            const isActive = idx === activeStep;
            return (
              <button
                key={idx}
                onClick={() => setActiveStep(idx)}
                className={`flex-1 min-w-[100px] p-2 sm:p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                  isActive
                    ? "bg-[#2C1A11] text-[#FFFDF9] border border-[#2C1A11] shadow-xs"
                    : "bg-white text-[#6B5344] border-[#E5D9CC] hover:border-[#2C1A11]"
                }`}
              >
                <div className="flex items-center justify-between text-[9px] uppercase font-mono font-bold">
                  <span className={isActive ? "text-[#FDE68A]" : "text-[#B45309]"}>
                    {s.stepNumber}
                  </span>
                  {isActive && <CheckCircle2 className="w-3 h-3 text-[#FDE68A]" />}
                </div>
                <div className="text-xs font-black truncate mt-0.5 font-serif">
                  {s.title.split(" ")[0]} {s.title.split(" ")[1]}
                </div>
              </button>
            );
          })}
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 space-y-6 overflow-y-auto flex-1 bg-[#FFFDF9]">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-[#FEF3C7] text-[#78350F] rounded-2xl border border-[#FDE68A] shrink-0">
              {current.icon}
            </div>
            <div className="space-y-1">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#B45309] bg-[#FEF3C7] px-2.5 py-0.5 rounded-full border border-[#FDE68A]">
                {current.tag}
              </span>
              <h3 className="font-serif font-black text-xl text-[#2C1A11]">
                {current.title}
              </h3>
              <p className="text-xs text-[#2C1A11] font-medium leading-relaxed">
                {current.summary}
              </p>
            </div>
          </div>

          {/* Details Bullet List */}
          <div className="bg-[#FAF6EE] border border-[#E5D9CC] rounded-2xl p-4 sm:p-5 space-y-2.5">
            <h4 className="text-[10px] uppercase tracking-wider font-extrabold text-[#6B5344]">
              What you can do:
            </h4>
            <ul className="space-y-2 text-xs text-[#2C1A11] font-sans">
              {current.details.map((detail, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-[#B45309] font-bold">•</span>
                  <span className="leading-relaxed">{detail}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Pro Tip Box */}
          <div className="bg-[#FEF3C7]/60 border border-[#FDE68A] rounded-xl p-3 text-xs text-[#78350F] font-bold flex items-center gap-2">
            <span>{current.tip}</span>
          </div>
        </div>

        {/* Footer Controls */}
        <div className="p-4 bg-[#FAF6EE] border-t border-[#E5D9CC] flex items-center justify-between gap-3">
          <div className="text-[11px] font-bold text-[#6B5344] font-mono">
            Step {activeStep + 1} of {steps.length}
          </div>

          <div className="flex items-center gap-2">
            {activeStep > 0 && (
              <button
                onClick={() => setActiveStep((prev) => prev - 1)}
                className="px-4 py-2 bg-white border border-[#E5D9CC] hover:border-[#2C1A11] text-[#2C1A11] text-xs font-bold uppercase tracking-wider rounded-xl transition-all cursor-pointer"
              >
                Back
              </button>
            )}

            {activeStep < steps.length - 1 ? (
              <button
                onClick={() => setActiveStep((prev) => prev + 1)}
                className="px-5 py-2 bg-[#2C1A11] hover:bg-[#3D2619] text-[#FFFDF9] text-xs font-black uppercase tracking-wider rounded-xl flex items-center gap-2 transition-all cursor-pointer shadow-xs"
              >
                <span>Next Step</span>
                <ArrowRight className="w-4 h-4 text-[#FDE68A]" />
              </button>
            ) : (
              <button
                onClick={() => {
                  onClose();
                  if (onStartPlanning) onStartPlanning();
                }}
                className="px-6 py-2 bg-[#D97706] hover:bg-[#B45309] text-white text-xs font-black uppercase tracking-wider rounded-xl flex items-center gap-2 transition-all cursor-pointer shadow-md"
              >
                <Coffee className="w-4 h-4 text-[#FDE68A]" />
                <span>Start Using Spark</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
