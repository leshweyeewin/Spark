import React, { useState, useEffect } from "react";
import { Coffee, Play, Pause, RotateCcw, Clock, CheckSquare, Square, PenTool, Sparkles, ArrowLeft, Lightbulb, X, ChevronRight, ChevronLeft, MessageSquare, Maximize2, Minimize2 } from "lucide-react";
import { CoffeePlan, QuestionItem } from "../types";

const CONVERSATION_TIPS = [
  {
    title: "The 80/20 Listening Rule",
    text: "Aim to listen 80% of the time. Encourage your contact to share stories, lessons, and personal perspectives.",
    category: "Rapport",
  },
  {
    title: "Micro-Note Taking",
    text: "Jot down short 2-3 word keywords instead of long sentences so you stay visually present and engaged.",
    category: "Etiquette",
  },
  {
    title: "Identify Specific Gold Nuggets",
    text: "Note 1 specific book, podcast, or piece of advice mentioned so you can reference it in your follow-up note.",
    category: "Follow-up",
  },
  {
    title: "Mindful Pacing",
    text: "Around the halfway mark, check your questions cheat sheet to ensure you cover your highest priority topics.",
    category: "Timing",
  },
  {
    title: "The Golden Referral Question",
    text: "Before wrapping up, ask: 'Is there anyone else in your team or network you'd recommend I connect with?'",
    category: "Networking",
  },
];

interface PocketModeProps {
  plan: CoffeePlan;
  selectedQuestions: QuestionItem[];
  onExit: () => void;
  onFinishAndDraftFollowup: (notes: string) => void;
}

export const PocketMode: React.FC<PocketModeProps> = ({
  plan,
  selectedQuestions,
  onExit,
  onFinishAndDraftFollowup,
}) => {
  const [targetDuration, setTargetDuration] = useState(plan.duration);
  const totalSecondsTarget = targetDuration * 60;
  const [secondsElapsed, setSecondsElapsed] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [timerMode, setTimerMode] = useState<"countdown" | "stopwatch">("countdown");
  const [checkedQuestionIds, setCheckedQuestionIds] = useState<string[]>([]);
  const [liveNotes, setLiveNotes] = useState("");
  const [isZenMode, setIsZenMode] = useState(false);
  const [currentZenQuestionIndex, setCurrentZenQuestionIndex] = useState(0);

  // Toast notification state
  const [tipIndex, setTipIndex] = useState(0);
  const [showToast, setShowToast] = useState(true);

  const currentTip = CONVERSATION_TIPS[tipIndex];

  // Auto-dismiss toast after 7 seconds, or cycle
  useEffect(() => {
    if (showToast) {
      const timer = setTimeout(() => {
        setShowToast(false);
      }, 7000);
      return () => clearTimeout(timer);
    }
  }, [showToast, tipIndex]);

  const handleNextTip = () => {
    setTipIndex((prev) => (prev + 1) % CONVERSATION_TIPS.length);
    setShowToast(true);
  };

  const remainingSeconds = totalSecondsTarget - secondsElapsed;
  const isOverTime = remainingSeconds < 0;
  const progressPercent = Math.min(100, Math.max(0, (secondsElapsed / totalSecondsTarget) * 100));

  useEffect(() => {
    let interval: any = null;
    if (isRunning) {
      interval = setInterval(() => {
        setSecondsElapsed((prev) => prev + 1);
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isRunning]);

  const toggleCheckQuestion = (id: string) => {
    if (checkedQuestionIds.includes(id)) {
      setCheckedQuestionIds(checkedQuestionIds.filter((qId) => qId !== id));
    } else {
      setCheckedQuestionIds([...checkedQuestionIds, id]);
    }
  };

  const formatTime = (totalSec: number) => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const formatCountdown = (remSec: number) => {
    if (remSec >= 0) {
      const mins = Math.floor(remSec / 60);
      const secs = remSec % 60;
      return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
    } else {
      const overSec = Math.abs(remSec);
      const mins = Math.floor(overSec / 60);
      const secs = overSec % 60;
      return `+${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
    }
  };

  // Determine current active agenda phase based on seconds elapsed
  let currentPhaseIndex = 0;
  let cumulativeMins = 0;
  const currentElapsedMins = secondsElapsed / 60;

  for (let i = 0; i < plan.agendaPhases.length; i++) {
    cumulativeMins += plan.agendaPhases[i].durationMinutes;
    if (currentElapsedMins <= cumulativeMins) {
      currentPhaseIndex = i;
      break;
    }
    if (i === plan.agendaPhases.length - 1) {
      currentPhaseIndex = i;
    }
  }

  const activePhase = plan.agendaPhases[currentPhaseIndex] || plan.agendaPhases[0];

  // Distraction-free Zen Mode view
  if (isZenMode) {
    const currentQ = selectedQuestions[currentZenQuestionIndex] || selectedQuestions[0];
    const isCurrentQChecked = currentQ ? checkedQuestionIds.includes(currentQ.id) : false;

    return (
      <div className="min-h-[75vh] bg-[#2C1A11] text-[#FFFDF9] rounded-3xl p-6 sm:p-10 flex flex-col justify-between space-y-8 shadow-2xl border border-[#4A3020] animate-fade-in relative max-w-4xl mx-auto">
        {/* Top Header Controls in Zen Mode */}
        <div className="flex items-center justify-between border-b border-[#4A3020] pb-6">
          <div className="flex items-center gap-3">
            <span className="p-2 bg-[#FEF3C7] text-[#78350F] rounded-xl border border-[#FDE68A]">
              <Sparkles className="w-5 h-5" />
            </span>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#FDE68A] bg-[#3D2619] px-2.5 py-0.5 rounded-full border border-[#4A3020]">
                  Zen Focus Mode Active
                </span>
                <span className="text-[10px] uppercase font-bold text-[#E5D9CC]">
                  {plan.personRole}
                </span>
              </div>
              <p className="text-xs text-[#E5D9CC]/80 font-sans mt-0.5">
                Distraction-free focus on timer and active conversation question.
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsZenMode(false)}
            className="px-4 py-2.5 bg-[#3D2619] hover:bg-[#4A3020] text-[#FFFDF9] text-[10px] uppercase font-extrabold tracking-wider rounded-xl border border-[#4A3020] flex items-center gap-2 transition-all cursor-pointer shadow-xs"
          >
            <Minimize2 className="w-4 h-4 text-[#FDE68A]" />
            <span>Exit Zen Mode</span>
          </button>
        </div>

        {/* Center Spotlight: Giant Timer & Focused Question */}
        <div className="space-y-8 my-auto text-center">
          {/* Big Timer */}
          <div className="space-y-3">
            <span className="text-[10px] uppercase tracking-[0.25em] font-extrabold text-[#FDE68A]">
              {timerMode === "countdown" ? "Time Remaining" : "Elapsed Time"}
            </span>
            <div
              className={`font-mono text-6xl sm:text-8xl font-black tracking-tight transition-colors ${
                timerMode === "countdown" && isOverTime
                  ? "text-rose-400 animate-pulse"
                  : timerMode === "countdown" && remainingSeconds <= 300
                  ? "text-amber-300 animate-pulse"
                  : "text-[#FFFDF9]"
              }`}
            >
              {timerMode === "countdown" ? formatCountdown(remainingSeconds) : formatTime(secondsElapsed)}
            </div>

            {/* Timer quick controls */}
            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                onClick={() => setIsRunning(!isRunning)}
                className={`px-6 py-3 text-white font-black text-xs uppercase tracking-widest rounded-xl cursor-pointer transition-all shadow-md flex items-center gap-2 ${
                  isRunning ? "bg-amber-600 hover:bg-amber-700" : "bg-[#D97706] hover:bg-[#B45309]"
                }`}
              >
                {isRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                <span>{isRunning ? "Pause" : "Start"}</span>
              </button>
              <button
                onClick={() => {
                  setIsRunning(false);
                  setSecondsElapsed(0);
                }}
                className="p-3 bg-[#3D2619] text-[#FFFDF9] hover:bg-[#4A3020] rounded-xl cursor-pointer transition-colors border border-[#4A3020]"
                title="Reset Timer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Focused Question Box */}
          {currentQ && (
            <div className="bg-[#3D2619]/80 border border-[#4A3020] rounded-3xl p-6 sm:p-8 space-y-4 max-w-2xl mx-auto shadow-xl">
              <div className="flex items-center justify-between text-[10px] font-extrabold uppercase tracking-wider text-[#FDE68A]">
                <span className="bg-[#2C1A11] px-3 py-1 rounded-full border border-[#4A3020]">
                  {currentQ.category}
                </span>
                <span>
                  Question {currentZenQuestionIndex + 1} of {selectedQuestions.length}
                </span>
              </div>

              <p className="text-xl sm:text-2xl font-serif italic text-[#FFFDF9] leading-relaxed font-medium">
                "{currentQ.question}"
              </p>

              {/* Question Navigation Controls */}
              <div className="flex items-center justify-between pt-4 border-t border-[#4A3020]">
                <button
                  disabled={currentZenQuestionIndex === 0}
                  onClick={() => setCurrentZenQuestionIndex((prev) => Math.max(0, prev - 1))}
                  className="px-3.5 py-2 bg-[#2C1A11] hover:bg-[#1E110A] disabled:opacity-30 text-[#FFFDF9] text-[10px] uppercase font-bold tracking-wider rounded-xl border border-[#4A3020] flex items-center gap-1 transition-all cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Prev</span>
                </button>

                <button
                  onClick={() => toggleCheckQuestion(currentQ.id)}
                  className={`px-4 py-2 rounded-xl text-[10px] uppercase font-extrabold tracking-wider border flex items-center gap-2 transition-all cursor-pointer ${
                    isCurrentQChecked
                      ? "bg-emerald-900/80 text-emerald-200 border-emerald-700"
                      : "bg-[#2C1A11] text-[#FDE68A] border-[#4A3020] hover:border-[#FDE68A]"
                  }`}
                >
                  {isCurrentQChecked ? (
                    <>
                      <CheckSquare className="w-4 h-4 text-emerald-400" />
                      <span>Asked & Checked</span>
                    </>
                  ) : (
                    <>
                      <Square className="w-4 h-4 text-[#FDE68A]" />
                      <span>Mark as Asked</span>
                    </>
                  )}
                </button>

                <button
                  disabled={currentZenQuestionIndex === selectedQuestions.length - 1}
                  onClick={() => setCurrentZenQuestionIndex((prev) => Math.min(selectedQuestions.length - 1, prev + 1))}
                  className="px-3.5 py-2 bg-[#2C1A11] hover:bg-[#1E110A] disabled:opacity-30 text-[#FFFDF9] text-[10px] uppercase font-bold tracking-wider rounded-xl border border-[#4A3020] flex items-center gap-1 transition-all cursor-pointer"
                >
                  <span>Next</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer info in Zen Mode */}
        <div className="pt-4 border-t border-[#4A3020] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#E5D9CC]">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#FDE68A]" />
            <span>Active Phase: <strong>{activePhase.title}</strong> ({activePhase.durationMinutes}m)</span>
          </div>

          <button
            onClick={() => onFinishAndDraftFollowup(liveNotes)}
            className="px-4 py-2 bg-[#D97706] hover:bg-[#B45309] text-white text-[10px] font-black uppercase tracking-widest rounded-xl transition-all cursor-pointer shadow-xs"
          >
            Finish Chat & Draft Note
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-4xl mx-auto animate-fade-in">
      {/* Pocket Mode Editorial Header */}
      <div className="bg-[#2C1A11] text-[#FFFDF9] rounded-2xl p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6 border border-[#2C1A11] shadow-sm relative overflow-hidden">
        {/* Subtle top progress bar */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#3D2619]">
          <div
            className={`h-full transition-all duration-500 ${
              isOverTime ? "bg-rose-500" : remainingSeconds <= 300 ? "bg-amber-400" : "bg-[#D97706]"
            }`}
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <div className="flex items-center gap-4 pt-1">
          <button
            onClick={onExit}
            className="p-3 bg-[#3D2619] text-[#FFFDF9] hover:bg-[#4A3020] rounded-xl cursor-pointer transition-colors"
            title="Exit Pocket Mode"
          >
            <ArrowLeft className="w-4 h-4 text-[#FDE68A]" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <span className="bg-[#FEF3C7] text-[#78350F] text-[9px] uppercase tracking-widest font-extrabold px-2.5 py-0.5 rounded-full border border-[#FDE68A]">
                Live Pocket Assistant
              </span>
              <span className="text-[10px] uppercase tracking-wider text-[#E5D9CC] font-bold">
                {targetDuration}m Target
              </span>
            </div>
            <h1 className="text-2xl font-serif font-black text-[#FFFDF9] mt-1">
              {plan.personRole} Coffee Chat
            </h1>
            <div className="flex items-center gap-2 flex-wrap">
              <button
                onClick={handleNextTip}
                className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 bg-[#3D2619] hover:bg-[#4A3020] text-[#FDE68A] text-[10px] uppercase font-extrabold tracking-wider rounded-lg border border-[#4A3020] transition-all cursor-pointer"
              >
                <Lightbulb className="w-3.5 h-3.5 text-[#FDE68A]" />
                <span>Get Conversation Tip</span>
              </button>
              <button
                onClick={() => setIsZenMode(true)}
                className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 bg-[#FEF3C7] hover:bg-[#FDE68A] text-[#78350F] text-[10px] uppercase font-extrabold tracking-wider rounded-lg border border-[#FDE68A] transition-all cursor-pointer shadow-xs"
              >
                <Maximize2 className="w-3.5 h-3.5 text-[#B45309]" />
                <span>Zen Focus Mode</span>
              </button>
            </div>
          </div>
        </div>

        {/* Countdown & Stopwatch Timer Panel */}
        <div
          className={`p-4 rounded-xl flex flex-col gap-3 min-w-64 transition-all duration-500 ${
            timerMode === "countdown" && remainingSeconds <= 300 && remainingSeconds > 0
              ? "bg-[#432311] border-2 border-amber-400/80 shadow-lg shadow-amber-500/20 ring-2 ring-amber-400/30"
              : timerMode === "countdown" && isOverTime
              ? "bg-[#3D1A1D] border-2 border-rose-500/80 shadow-lg shadow-rose-500/20"
              : "bg-[#3D2619] border border-[#4A3020]"
          }`}
        >
          <div className="flex items-center justify-between border-b border-[#4A3020] pb-2">
            <div className="flex items-center gap-1 bg-[#2C1A11] p-1 rounded-lg">
              <button
                onClick={() => setTimerMode("countdown")}
                className={`px-2.5 py-1 text-[9px] uppercase font-bold tracking-wider rounded-md transition-colors cursor-pointer ${
                  timerMode === "countdown"
                    ? "bg-[#D97706] text-white"
                    : "text-[#E5D9CC] hover:text-white"
                }`}
              >
                Countdown
              </button>
              <button
                onClick={() => setTimerMode("stopwatch")}
                className={`px-2.5 py-1 text-[9px] uppercase font-bold tracking-wider rounded-md transition-colors cursor-pointer ${
                  timerMode === "stopwatch"
                    ? "bg-[#D97706] text-white"
                    : "text-[#E5D9CC] hover:text-white"
                }`}
              >
                Elapsed
              </button>
            </div>

            <button
              onClick={() => setTargetDuration((prev) => prev + 5)}
              className="px-2 py-1 text-[9px] uppercase font-bold tracking-wider text-[#FDE68A] bg-[#2C1A11] hover:bg-[#4A3020] rounded-md transition-colors cursor-pointer border border-[#4A3020]"
              title="Add 5 minutes to chat target duration"
            >
              +5 min
            </button>
          </div>

          <div className="flex items-center justify-between gap-4">
            <div>
              <div className="text-[9px] uppercase tracking-widest font-bold text-[#FDE68A] flex items-center gap-1">
                <span>{timerMode === "countdown" ? "Time Remaining" : "Elapsed Time"}</span>
                {timerMode === "countdown" && isOverTime && (
                  <span className="text-rose-400 font-extrabold">(Overtime)</span>
                )}
                {timerMode === "countdown" && remainingSeconds <= 300 && remainingSeconds > 0 && (
                  <span className="text-amber-300 font-extrabold animate-pulse">(Wrap Up)</span>
                )}
              </div>
              <div
                className={`font-mono text-2xl sm:text-3xl font-bold tracking-tight transition-colors ${
                  timerMode === "countdown" && isOverTime
                    ? "text-rose-400 animate-pulse"
                    : timerMode === "countdown" && remainingSeconds <= 300
                    ? "text-amber-300 animate-pulse"
                    : "text-[#FFFDF9]"
                }`}
              >
                {timerMode === "countdown" ? formatCountdown(remainingSeconds) : formatTime(secondsElapsed)}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsRunning(!isRunning)}
                className={`p-3 text-white font-black rounded-lg cursor-pointer transition-colors shadow-xs ${
                  isRunning ? "bg-amber-600 hover:bg-amber-700" : "bg-[#D97706] hover:bg-[#B45309]"
                }`}
                title={isRunning ? "Pause Timer" : "Start Timer"}
              >
                {isRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </button>
              <button
                onClick={() => {
                  setIsRunning(false);
                  setSecondsElapsed(0);
                }}
                className="p-3 bg-[#4A3020] text-[#FFFDF9] hover:bg-[#5C3E2A] rounded-lg cursor-pointer transition-colors"
                title="Reset Timer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* 5-minute visual wrap-up notice */}
          {timerMode === "countdown" && remainingSeconds <= 300 && remainingSeconds > 0 && (
            <div className="flex items-center gap-2 px-3 py-1.5 bg-amber-500/20 text-amber-200 border border-amber-400/40 rounded-lg text-[10px] font-extrabold uppercase tracking-wider animate-pulse">
              <Clock className="w-3.5 h-3.5 text-amber-300 shrink-0" />
              <span>5 Mins Remaining: Pivot to Closing Questions</span>
            </div>
          )}
        </div>
      </div>

      {/* Live Phase Progress Alert */}
      <div className="bg-[#FAF6EE] border border-[#E5D9CC] rounded-2xl p-6 flex items-center justify-between gap-6 shadow-xs">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-extrabold text-[#B45309]">
            <Clock className="w-3.5 h-3.5 text-[#B45309]" />
            <span>Active Phase ({currentPhaseIndex + 1}/{plan.agendaPhases.length})</span>
          </div>
          <h2 className="text-xl font-serif font-bold text-[#2C1A11]">
            {activePhase.title} ({activePhase.durationMinutes} min)
          </h2>
          <p className="text-xs text-[#6B5344] font-sans">
            {activePhase.description}
          </p>
        </div>

        <div className="hidden md:block text-right border-l border-[#E5D9CC] pl-6 min-w-40">
          <span className="text-[9px] uppercase tracking-widest font-extrabold text-[#B45309] block mb-1">Phase Goal</span>
          <p className="text-xs font-bold text-[#2C1A11]">{activePhase.keyGoal}</p>
        </div>
      </div>

      {/* Main Pocket Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Selected Questions Checklist */}
        <div className="bg-[#FFFDF9] border border-[#E5D9CC] rounded-2xl p-6 space-y-6 shadow-xs">
          <div className="flex items-center justify-between border-b border-[#E5D9CC] pb-4">
            <h2 className="font-serif font-bold text-xl text-[#2C1A11] flex items-center gap-2">
              <Coffee className="w-4 h-4 text-[#B45309]" />
              <span>Questions Cheat Sheet</span>
            </h2>
            <span className="text-[10px] uppercase tracking-wider text-[#6B5344] font-bold">
              {checkedQuestionIds.length} / {selectedQuestions.length} asked
            </span>
          </div>

          <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
            {selectedQuestions.map((q) => {
              const isChecked = checkedQuestionIds.includes(q.id);
              return (
                <button
                  key={q.id}
                  onClick={() => toggleCheckQuestion(q.id)}
                  className={`w-full text-left p-4 border rounded-xl transition-all cursor-pointer flex items-start gap-3 ${
                    isChecked
                      ? "bg-[#FAF6EE] border-[#E5D9CC] opacity-60 line-through text-[#6B5344]"
                      : "bg-[#FFFDF9] border-[#E5D9CC] hover:border-[#2C1A11] text-[#2C1A11]"
                  }`}
                >
                  <div className="mt-0.5 text-[#B45309] shrink-0">
                    {isChecked ? (
                      <CheckSquare className="w-4 h-4 text-[#2C1A11]" />
                    ) : (
                      <Square className="w-4 h-4 text-[#B45309]" />
                    )}
                  </div>
                  <div className="space-y-1">
                    <span className="text-[9px] font-extrabold uppercase tracking-widest bg-[#2C1A11] text-[#FFFDF9] px-2 py-0.5 rounded-md">
                      {q.category}
                    </span>
                    <p className="text-sm font-serif italic leading-snug">
                      "{q.question}"
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Live Scratchpad Notes */}
        <div className="bg-[#FFFDF9] border border-[#E5D9CC] rounded-2xl p-6 space-y-6 flex flex-col justify-between shadow-xs">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-[#E5D9CC] pb-4">
              <h2 className="font-serif font-bold text-xl text-[#2C1A11] flex items-center gap-2">
                <PenTool className="w-4 h-4 text-[#B45309]" />
                <span>Live Notes & Takeaways</span>
              </h2>
              <span className="text-[10px] uppercase tracking-wider text-[#6B5344] font-bold">Auto-saves</span>
            </div>

            <textarea
              value={liveNotes}
              onChange={(e) => setLiveNotes(e.target.value)}
              placeholder="Jot down key points discussed, book recommendations, team referrals, or key advice..."
              rows={8}
              className="w-full p-4 border border-[#E5D9CC] rounded-xl bg-[#FAF6EE] text-[#2C1A11] text-xs focus:outline-none focus:border-[#2C1A11] focus:bg-white resize-none placeholder:text-[#6B5344]/50 font-sans leading-relaxed transition-all"
            />
          </div>

          <div className="pt-2">
            <button
              onClick={() => onFinishAndDraftFollowup(liveNotes)}
              className="w-full py-4 bg-[#2C1A11] hover:bg-[#3D2619] text-[#FFFDF9] text-[10px] font-black uppercase tracking-widest rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xs"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#FDE68A]" />
              <span>Finish Chat & Draft Thank You Note</span>
            </button>
          </div>
        </div>
      </div>

      {/* Floating Toast Conversation Tip Notification */}
      {showToast && currentTip && (
        <div className="fixed bottom-6 right-6 z-50 max-w-sm w-full bg-[#2C1A11] text-[#FFFDF9] rounded-2xl p-5 shadow-2xl border border-[#4A3020] animate-fade-in space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="p-1.5 bg-[#D97706] text-white rounded-lg shrink-0">
                <Lightbulb className="w-4 h-4" />
              </span>
              <div>
                <span className="text-[9px] uppercase tracking-widest font-extrabold text-[#FDE68A] block">
                  Conversation Tip • {currentTip.category}
                </span>
                <h4 className="text-sm font-serif font-bold text-[#FFFDF9] leading-tight">
                  {currentTip.title}
                </h4>
              </div>
            </div>
            <button
              onClick={() => setShowToast(false)}
              className="p-1 text-[#E5D9CC] hover:text-white hover:bg-[#3D2619] rounded-lg transition-colors cursor-pointer"
              title="Dismiss Tip"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <p className="text-xs text-[#E5D9CC] leading-relaxed font-sans pl-1">
            "{currentTip.text}"
          </p>

          <div className="flex items-center justify-between pt-2 border-t border-[#3D2619]">
            <span className="text-[9px] text-[#E5D9CC]/70 font-bold uppercase tracking-wider">
              Tip {tipIndex + 1} of {CONVERSATION_TIPS.length}
            </span>
            <button
              onClick={handleNextTip}
              className="text-[10px] uppercase font-extrabold text-[#FDE68A] hover:text-white flex items-center gap-1 transition-colors cursor-pointer"
            >
              <span>Next Tip</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
