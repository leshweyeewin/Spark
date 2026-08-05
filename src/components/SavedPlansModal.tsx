import React from "react";
import { Coffee, Trash2, ArrowRight, Bookmark, Clock, Calendar } from "lucide-react";
import { CoffeePlan } from "../types";

interface SavedPlansModalProps {
  savedPlans: CoffeePlan[];
  onSelectPlan: (plan: CoffeePlan) => void;
  onDeletePlan: (id: string) => void;
  onClose: () => void;
}

export const SavedPlansModal: React.FC<SavedPlansModalProps> = ({
  savedPlans,
  onSelectPlan,
  onDeletePlan,
  onClose,
}) => {
  return (
    <div className="space-y-8 max-w-4xl mx-auto animate-fade-in">
      {/* Header */}
      <div className="bg-[#FFFDF9] border border-[#E5D9CC] rounded-2xl p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6 shadow-xs">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#B45309] bg-[#FEF3C7] px-3 py-1 rounded-full border border-[#FDE68A] w-fit">
            <Bookmark className="w-3.5 h-3.5 text-[#B45309]" />
            <span>Saved Coffee Plans ({savedPlans.length})</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-serif font-black text-[#2C1A11] tracking-tight">
            Coffee Chat Library
          </h1>
          <p className="text-xs text-[#6B5344] font-sans">
            Revisit past coffee chat plans, agendas, and saved question decks anytime.
          </p>
        </div>
      </div>

      {/* List */}
      {savedPlans.length === 0 ? (
        <div className="bg-[#FFFDF9] border border-dashed border-[#E5D9CC] rounded-2xl p-12 text-center space-y-4">
          <div className="w-12 h-12 bg-[#FAF6EE] text-[#B45309] rounded-2xl flex items-center justify-center mx-auto border border-[#E5D9CC]">
            <Coffee className="w-6 h-6" />
          </div>
          <h3 className="font-serif font-bold text-xl text-[#2C1A11]">
            No saved coffee plans yet
          </h3>
          <p className="text-xs text-[#6B5344] max-w-sm mx-auto font-sans">
            Generate a coffee chat plan and tap "Save Plan" to store it here for future reference!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {savedPlans.map((plan) => (
            <div
              key={plan.id}
              className="bg-[#FFFDF9] border border-[#E5D9CC] hover:border-[#2C1A11] rounded-2xl p-6 flex flex-col justify-between space-y-6 transition-all shadow-xs"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-[#6B5344]">
                  <span className="flex items-center gap-1 text-[#B45309] font-extrabold">
                    <Clock className="w-3.5 h-3.5" />
                    {plan.duration} mins
                  </span>
                  <span className="flex items-center gap-1 font-bold">
                    <Calendar className="w-3.5 h-3.5" />
                    {new Date(plan.createdAt).toLocaleDateString()}
                  </span>
                </div>

                <h3 className="font-serif font-bold text-xl text-[#2C1A11] leading-snug">
                  {plan.chatTitle}
                </h3>
                <p className="text-xs text-[#6B5344] line-clamp-2 leading-relaxed font-sans">
                  {plan.cozySummary}
                </p>
              </div>

              <div className="pt-4 border-t border-[#E5D9CC] flex items-center justify-between">
                <button
                  onClick={() => onDeletePlan(plan.id)}
                  className="px-2 py-1 text-rose-800 hover:text-rose-950 transition-colors cursor-pointer text-[10px] uppercase font-bold tracking-wider flex items-center gap-1"
                  title="Delete Plan"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Remove</span>
                </button>

                <button
                  onClick={() => {
                    onSelectPlan(plan);
                    onClose();
                  }}
                  className="px-5 py-2.5 bg-[#2C1A11] hover:bg-[#3D2619] text-[#FFFDF9] text-[10px] uppercase tracking-widest font-black rounded-xl flex items-center gap-2 transition-all cursor-pointer shadow-xs"
                >
                  <span>Open Plan</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#FDE68A]" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
