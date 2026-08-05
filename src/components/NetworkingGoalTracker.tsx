import React, { useState, useEffect, useRef } from "react";
import { Target, Trophy, TrendingUp, CheckCircle2, Flame, Edit2, Check, Sparkles, Calendar, Coffee, PartyPopper, Award } from "lucide-react";
import confetti from "canvas-confetti";
import { ChatHistoryEntry } from "../types";

const GOAL_STORAGE_KEY = "spark_monthly_networking_goal_v1";
const DEFAULT_GOAL = 5;

interface NetworkingGoalTrackerProps {
  history: ChatHistoryEntry[];
  onPlanNewChat?: () => void;
  compact?: boolean;
}

export const NetworkingGoalTracker: React.FC<NetworkingGoalTrackerProps> = ({
  history,
  onPlanNewChat,
  compact = false,
}) => {
  const [monthlyGoal, setMonthlyGoal] = useState<number>(DEFAULT_GOAL);
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [tempGoalInput, setTempGoalInput] = useState<string>(DEFAULT_GOAL.toString());
  const hasCelebratedRef = useRef<boolean>(false);

  // Load monthly goal from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(GOAL_STORAGE_KEY);
      if (stored) {
        const parsed = parseInt(stored, 10);
        if (!isNaN(parsed) && parsed > 0) {
          setMonthlyGoal(parsed);
          setTempGoalInput(parsed.toString());
        }
      }
    } catch (e) {
      console.error("Failed to load networking goal:", e);
    }
  }, []);

  // Save monthly goal
  const handleSaveGoal = (newGoalValue: number) => {
    const validGoal = Math.max(1, Math.min(50, newGoalValue));
    setMonthlyGoal(validGoal);
    setTempGoalInput(validGoal.toString());
    setIsEditing(false);
    hasCelebratedRef.current = false;
    try {
      localStorage.setItem(GOAL_STORAGE_KEY, validGoal.toString());
    } catch (e) {
      console.error("Failed to save networking goal:", e);
    }
  };

  // Calculate current month's chats
  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();
  const currentMonthName = now.toLocaleString("default", { month: "long" });

  const currentMonthChats = history.filter((item) => {
    if (!item.date) return false;
    const itemDate = new Date(item.date);
    return itemDate.getMonth() === currentMonth && itemDate.getFullYear() === currentYear;
  }).length;

  const progressPercent = Math.min(100, Math.round((currentMonthChats / monthlyGoal) * 100));
  const remainingChats = Math.max(0, monthlyGoal - currentMonthChats);
  const isGoalAchieved = currentMonthChats >= monthlyGoal;

  // Trigger confetti burst celebration
  const triggerConfettiCelebration = () => {
    // Multi-stage confetti pop
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#FDE68A", "#B45309", "#10B981", "#D97706", "#3B82F6"],
    });

    setTimeout(() => {
      confetti({
        particleCount: 50,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ["#FDE68A", "#B45309", "#10B981"],
      });
      confetti({
        particleCount: 50,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ["#FDE68A", "#B45309", "#10B981"],
      });
    }, 250);
  };

  // Trigger confetti once when user hits goal
  useEffect(() => {
    if (isGoalAchieved && !hasCelebratedRef.current) {
      triggerConfettiCelebration();
      hasCelebratedRef.current = true;
    }
  }, [isGoalAchieved, currentMonthChats, monthlyGoal]);

  // Motivational message
  const getMotivationalMessage = () => {
    if (isGoalAchieved) {
      return {
        text: `🎯 Monthly goal reached! (${currentMonthChats}/${monthlyGoal}) Outstanding networking momentum!`,
        color: "text-emerald-800 bg-emerald-50 border-emerald-300",
      };
    }
    if (progressPercent >= 50) {
      return {
        text: `🔥 More than halfway there! ${remainingChats} more chat${remainingChats === 1 ? "" : "s"} to hit your ${currentMonthName} target.`,
        color: "text-amber-800 bg-amber-50 border-amber-200",
      };
    }
    if (currentMonthChats > 0) {
      return {
        text: `☕ Great start! You've logged ${currentMonthChats} chat${currentMonthChats === 1 ? "" : "s"} so far this month.`,
        color: "text-amber-900 bg-[#FAF6EE] border-[#E5D9CC]",
      };
    }
    return {
      text: `🌱 Kick off ${currentMonthName}! Schedule your first coffee chat to start building progress.`,
      color: "text-[#6B5344] bg-[#FAF6EE] border-[#E5D9CC]",
    };
  };

  const motivation = getMotivationalMessage();

  if (compact) {
    return (
      <div className="bg-[#FFFDF9] border border-[#E5D9CC] rounded-2xl p-4 space-y-3 shadow-xs font-sans">
        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <Target className="w-4 h-4 text-[#B45309]" />
            <span className="font-serif font-black text-[#2C1A11]">
              {currentMonthName} Networking Goal
            </span>
          </div>
          <span className="font-extrabold text-[#B45309]">
            {currentMonthChats} / {monthlyGoal} Chats ({progressPercent}%)
          </span>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-[#E5D9CC]/60 rounded-full h-3 overflow-hidden p-0.5 border border-[#E5D9CC]">
          <div
            className={`h-full rounded-full transition-all duration-700 ${
              isGoalAchieved ? "bg-emerald-600" : "bg-[#B45309]"
            }`}
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#FFFDF9] border border-[#E5D9CC] rounded-3xl p-6 sm:p-8 space-y-6 shadow-xs font-sans relative overflow-hidden">
      {/* Decorative Warm Accent Background */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-radial from-[#FDE68A]/30 to-transparent rounded-full blur-2xl pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E5D9CC] pb-5">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#B45309] bg-[#FEF3C7] px-3 py-1 rounded-full border border-[#FDE68A] w-fit">
            <Target className="w-3.5 h-3.5 text-[#B45309]" />
            <span>Profile & Monthly Target</span>
          </div>
          <h2 className="font-serif font-black text-2xl sm:text-3xl text-[#2C1A11] flex items-center gap-2">
            <span>Networking Goal Tracker</span>
            {isGoalAchieved && (
              <span className="text-emerald-600 bg-emerald-100 p-1 rounded-full border border-emerald-300" title="Goal Achieved!">
                <Trophy className="w-5 h-5" />
              </span>
            )}
          </h2>
          <p className="text-xs text-[#6B5344]">
            Target coffee chats for <strong className="text-[#2C1A11]">{currentMonthName} {currentYear}</strong> based on your actual history.
          </p>
        </div>

        {/* Target Edit Toggle / Controls */}
        <div className="flex items-center gap-2">
          {!isEditing ? (
            <button
              onClick={() => {
                setTempGoalInput(monthlyGoal.toString());
                setIsEditing(true);
              }}
              className="px-3.5 py-2 bg-[#FAF6EE] hover:bg-[#FEF3C7] text-[#2C1A11] border border-[#E5D9CC] hover:border-[#FDE68A] rounded-xl text-[10px] font-extrabold uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <Edit2 className="w-3.5 h-3.5 text-[#B45309]" />
              <span>Change Goal ({monthlyGoal}/mo)</span>
            </button>
          ) : (
            <div className="flex items-center gap-2 bg-[#FAF6EE] p-1.5 rounded-2xl border border-[#E5D9CC]">
              <span className="text-[10px] font-bold text-[#6B5344] pl-2 uppercase">Target:</span>
              <input
                type="number"
                min="1"
                max="50"
                value={tempGoalInput}
                onChange={(e) => setTempGoalInput(e.target.value)}
                className="w-16 p-1.5 bg-white border border-[#E5D9CC] rounded-lg text-xs font-bold text-[#2C1A11] text-center focus:outline-none focus:border-[#2C1A11]"
              />
              <button
                onClick={() => handleSaveGoal(parseInt(tempGoalInput, 10) || DEFAULT_GOAL)}
                className="p-2 bg-[#2C1A11] hover:bg-[#3D2619] text-white rounded-lg cursor-pointer transition-colors"
                title="Save Goal"
              >
                <Check className="w-3.5 h-3.5 text-[#FDE68A]" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Preset Quick Select Buttons (When Editing) */}
      {isEditing && (
        <div className="p-3 bg-[#FAF6EE] border border-[#E5D9CC] rounded-2xl flex flex-wrap items-center gap-2 text-xs">
          <span className="text-[10px] uppercase font-bold text-[#6B5344] mr-2">Quick Presets:</span>
          {[2, 4, 6, 8, 10, 12].map((preset) => (
            <button
              key={preset}
              onClick={() => handleSaveGoal(preset)}
              className={`px-3 py-1 rounded-lg font-bold transition-all cursor-pointer text-xs ${
                monthlyGoal === preset
                  ? "bg-[#2C1A11] text-[#FFFDF9]"
                  : "bg-white border border-[#E5D9CC] text-[#2C1A11] hover:border-[#2C1A11]"
              }`}
            >
              {preset} chats / mo
            </button>
          ))}
        </div>
      )}

      {/* Main Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Card 1: Completed This Month */}
        <div className="bg-[#FAF6EE] border border-[#E5D9CC] p-4 rounded-2xl flex items-center gap-3.5">
          <div className="p-3 bg-[#FEF3C7] text-[#78350F] rounded-xl border border-[#FDE68A] shrink-0">
            <Coffee className="w-6 h-6 text-[#B45309]" />
          </div>
          <div>
            <span className="text-[10px] uppercase font-extrabold tracking-wider text-[#6B5344] block">
              {currentMonthName} Chats
            </span>
            <div className="flex items-baseline gap-1.5">
              <span className="text-2xl font-serif font-black text-[#2C1A11]">
                {currentMonthChats}
              </span>
              <span className="text-xs text-[#6B5344] font-bold">/ {monthlyGoal} chats</span>
            </div>
          </div>
        </div>

        {/* Card 2: Goal Completion Rate */}
        <div className="bg-[#FAF6EE] border border-[#E5D9CC] p-4 rounded-2xl flex items-center gap-3.5">
          <div className={`p-3 rounded-xl border shrink-0 ${isGoalAchieved ? "bg-emerald-100 text-emerald-800 border-emerald-200" : "bg-[#FEF3C7] text-[#78350F] border-[#FDE68A]"}`}>
            {isGoalAchieved ? (
              <CheckCircle2 className="w-6 h-6 text-emerald-600" />
            ) : (
              <Flame className="w-6 h-6 text-[#B45309]" />
            )}
          </div>
          <div>
            <span className="text-[10px] uppercase font-extrabold tracking-wider text-[#6B5344] block">
              Monthly Goal Progress
            </span>
            <div className="flex items-baseline gap-1.5">
              <span className="text-2xl font-serif font-black text-[#2C1A11]">
                {progressPercent}%
              </span>
              <span className="text-xs text-[#6B5344] font-bold">
                {isGoalAchieved ? "Goal Met!" : `${remainingChats} left`}
              </span>
            </div>
          </div>
        </div>

        {/* Card 3: Lifetime Chats Logged */}
        <div className="bg-[#FAF6EE] border border-[#E5D9CC] p-4 rounded-2xl flex items-center gap-3.5">
          <div className="p-3 bg-[#FEF3C7] text-[#78350F] rounded-xl border border-[#FDE68A] shrink-0">
            <Trophy className="w-6 h-6 text-[#B45309]" />
          </div>
          <div>
            <span className="text-[10px] uppercase font-extrabold tracking-wider text-[#6B5344] block">
              Lifetime Connections
            </span>
            <div className="flex items-baseline gap-1.5">
              <span className="text-2xl font-serif font-black text-[#2C1A11]">
                {history.length}
              </span>
              <span className="text-xs text-[#6B5344] font-bold">total logged</span>
            </div>
          </div>
        </div>
      </div>

      {/* Visual Progress Bar Section */}
      <div className="space-y-3 bg-[#FAF6EE]/80 p-5 rounded-2xl border border-[#E5D9CC]">
        <div className="flex items-center justify-between text-xs font-bold text-[#2C1A11]">
          <span className="flex items-center gap-1.5">
            <TrendingUp className="w-4 h-4 text-[#B45309]" />
            Monthly Pace Tracker ({currentMonthName})
          </span>
          <span className="font-mono text-[#B45309]">
            {currentMonthChats} of {monthlyGoal} Completed
          </span>
        </div>

        {/* Animated Bar */}
        <div className="relative w-full bg-[#E5D9CC]/70 rounded-full h-4 overflow-hidden p-0.5 border border-[#E5D9CC]">
          <div
            className={`h-full rounded-full transition-all duration-1000 ease-out ${
              isGoalAchieved
                ? "bg-gradient-to-r from-emerald-600 via-teal-500 to-amber-500 shadow-sm"
                : "bg-gradient-to-r from-[#B45309] to-amber-500 shadow-sm"
            }`}
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Goal Achievement Celebration Banner with Confetti Trigger */}
        {isGoalAchieved && (
          <div className="bg-gradient-to-r from-emerald-900 via-[#2C1A11] to-[#3D2619] text-[#FFFDF9] p-4 sm:p-5 rounded-2xl border border-emerald-500/50 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4 animate-fade-in relative overflow-hidden">
            <div className="flex items-center gap-3.5 z-10">
              <div className="p-3 bg-emerald-500 text-white rounded-2xl shadow-lg border border-emerald-300 animate-bounce">
                <Trophy className="w-6 h-6" />
              </div>
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#FDE68A] bg-emerald-950/80 px-2.5 py-0.5 rounded-full border border-emerald-700">
                    Goal Master Badge Unlocked!
                  </span>
                  <Award className="w-4 h-4 text-[#FDE68A]" />
                </div>
                <h3 className="font-serif font-black text-base sm:text-lg text-[#FFFDF9]">
                  {currentMonthName} Coffee Chat Target Accomplished!
                </h3>
                <p className="text-xs text-[#E5D9CC] font-sans">
                  You logged {currentMonthChats} chats against your target of {monthlyGoal}. Keep making great connections!
                </p>
              </div>
            </div>

            <button
              onClick={triggerConfettiCelebration}
              className="px-4 py-2.5 bg-[#FEF3C7] hover:bg-[#FDE68A] text-[#78350F] rounded-xl text-xs font-black uppercase tracking-wider flex items-center gap-2 transition-all cursor-pointer shadow-md hover:scale-105 shrink-0 z-10"
            >
              <PartyPopper className="w-4 h-4 text-[#B45309]" />
              <span>Celebrate!</span>
            </button>
          </div>
        )}

        {/* Motivational Banner */}
        <div className={`p-3 rounded-xl border text-xs font-medium flex items-center justify-between gap-3 ${motivation.color}`}>
          <span>{motivation.text}</span>
          {onPlanNewChat && !isGoalAchieved && (
            <button
              onClick={onPlanNewChat}
              className="px-3 py-1 bg-[#2C1A11] hover:bg-[#3D2619] text-[#FFFDF9] text-[10px] uppercase font-extrabold tracking-wider rounded-lg shrink-0 transition-colors cursor-pointer"
            >
              + Plan Chat
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
