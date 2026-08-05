import React, { useState } from "react";
import { X, Sparkles, Copy, Check, Send, Mail, Linkedin, History, Star } from "lucide-react";

interface FollowupModalProps {
  isOpen: boolean;
  onClose: () => void;
  personRole: string;
  companyOrIndustry?: string;
  initialNotes: string;
  onSaveToHistory?: (entry: {
    personRole: string;
    companyOrIndustry?: string;
    followupSnippet: string;
    date: string;
    vibeScore?: number;
    keyTakeaways?: string;
    outcomeTag?: "Met Potential Mentor" | "Got Referral / Intro" | "High Impact Insight" | "Casual Relationship" | "Collaborative Opportunity";
  }) => void;
}

export const FollowupModal: React.FC<FollowupModalProps> = ({
  isOpen,
  onClose,
  personRole,
  companyOrIndustry,
  initialNotes,
  onSaveToHistory,
}) => {
  const [notes, setNotes] = useState(initialNotes || "");
  const [vibeScore, setVibeScore] = useState(5);
  const [keyTakeaways, setKeyTakeaways] = useState("");
  const [outcomeTag, setOutcomeTag] = useState<"Met Potential Mentor" | "Got Referral / Intro" | "High Impact Insight" | "Casual Relationship" | "Collaborative Opportunity">("High Impact Insight");
  const [tone, setTone] = useState("Warm & Friendly");
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<{ email: string; linkedin: string } | null>(null);
  const [copiedType, setCopiedType] = useState<"email" | "linkedin" | null>(null);
  const [activeTab, setActiveTab] = useState<"email" | "linkedin">("email");
  const [hasLoggedHistory, setHasLoggedHistory] = useState(false);

  if (!isOpen) return null;

  const handleGenerate = async () => {
    setIsLoading(true);
    setHasLoggedHistory(false);
    try {
      const response = await fetch("/api/generate-followup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          notes: notes || "great advice on career development and team culture",
          personRole: personRole || "Mentor",
          tone,
        }),
      });
      const data = await response.json();
      setResult(data);

      if (onSaveToHistory) {
        onSaveToHistory({
          personRole: personRole || "Coffee Partner",
          companyOrIndustry,
          followupSnippet: data.email ? data.email.slice(0, 200) + "..." : notes,
          date: new Date().toISOString(),
          vibeScore,
          keyTakeaways,
          outcomeTag,
        });
        setHasLoggedHistory(true);
      }
    } catch (err) {
      console.error("Follow-up error:", err);
      const fallbackEmail = `Hi there,\n\nThank you so much for taking time for coffee today! I really appreciated your insights on ${notes || "your career journey"}.\n\nBest regards,\n[Your Name]`;
      setResult({
        email: fallbackEmail,
        linkedin: `Thanks for the great coffee chat today! Loved learning about ${notes || "your work"}. Let's stay in touch!`,
      });

      if (onSaveToHistory) {
        onSaveToHistory({
          personRole: personRole || "Coffee Partner",
          companyOrIndustry,
          followupSnippet: fallbackEmail.slice(0, 150) + "...",
          date: new Date().toISOString(),
          vibeScore,
          keyTakeaways,
          outcomeTag,
        });
        setHasLoggedHistory(true);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = (text: string, type: "email" | "linkedin") => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#2C1A11]/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-[#FFFDF9] border border-[#E5D9CC] rounded-3xl max-w-2xl w-full p-8 sm:p-10 space-y-6 relative max-h-[90vh] overflow-y-auto shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E5D9CC] pb-6">
          <div className="space-y-1">
            <div className="text-[10px] uppercase tracking-[0.2em] font-extrabold text-[#B45309] bg-[#FEF3C7] px-3 py-0.5 rounded-full border border-[#FDE68A] w-fit flex items-center gap-1.5">
              <Send className="w-3.5 h-3.5 text-[#B45309]" />
              <span>Post-Coffee Protocol</span>
            </div>
            <h2 className="font-serif font-black text-2xl sm:text-3xl text-[#2C1A11]">
              Draft Thank-You Note
            </h2>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-[#6B5344] hover:text-[#2C1A11] transition-colors cursor-pointer rounded-lg hover:bg-[#FAF6EE]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Input Form */}
        <div className="space-y-6">
          {/* Vibe Score Rating & Outcome Tag */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#FAF6EE] p-4 rounded-2xl border border-[#E5D9CC]">
            <div className="space-y-2">
              <label className="block text-[10px] uppercase tracking-wider font-extrabold text-[#2C1A11]">
                Rate Conversation Vibe (1 - 5)
              </label>
              <div className="flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setVibeScore(star)}
                    className="p-1.5 transition-transform hover:scale-110 cursor-pointer"
                    title={`${star} out of 5 stars`}
                  >
                    <Star
                      className={`w-5 h-5 ${
                        star <= vibeScore
                          ? "fill-[#B45309] text-[#B45309]"
                          : "text-[#E5D9CC] hover:text-[#B45309]/50"
                      }`}
                    />
                  </button>
                ))}
                <span className="text-xs font-bold text-[#2C1A11] ml-2 font-mono">
                  {vibeScore}/5
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-[10px] uppercase tracking-wider font-extrabold text-[#2C1A11]">
                Primary Outcome
              </label>
              <select
                value={outcomeTag}
                onChange={(e) => setOutcomeTag(e.target.value as any)}
                className="w-full p-2.5 border border-[#E5D9CC] rounded-xl bg-white text-xs font-bold text-[#2C1A11] focus:outline-none focus:border-[#2C1A11]"
              >
                <option value="Met Potential Mentor">Met Potential Mentor</option>
                <option value="Got Referral / Intro">Got Referral / Intro</option>
                <option value="High Impact Insight">High Impact Insight</option>
                <option value="Casual Relationship">Casual Relationship</option>
                <option value="Collaborative Opportunity">Collaborative Opportunity</option>
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-[10px] uppercase tracking-wider font-extrabold text-[#2C1A11]">
              Key Highlights & Takeaways
            </label>
            <textarea
              value={notes}
              onChange={(e) => {
                setNotes(e.target.value);
                setKeyTakeaways(e.target.value);
              }}
              placeholder="e.g. Recommended checking out 'Designing Data-Intensive Applications', offered to introduce me to Sarah on the AI team..."
              rows={3}
              className="w-full p-4 border border-[#E5D9CC] rounded-xl bg-[#FAF6EE] text-xs text-[#2C1A11] focus:outline-none focus:border-[#2C1A11] focus:bg-white resize-none placeholder:text-[#6B5344]/50 font-sans transition-all"
            />
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="space-y-2 w-full sm:w-auto">
              <label className="block text-[10px] uppercase tracking-wider font-extrabold text-[#2C1A11]">
                Desired Tone
              </label>
              <select
                value={tone}
                onChange={(e) => setTone(e.target.value)}
                className="px-4 py-2.5 border border-[#E5D9CC] rounded-xl bg-[#FAF6EE] text-xs font-bold text-[#2C1A11] focus:outline-none focus:border-[#2C1A11]"
              >
                <option value="Warm & Friendly">Warm & Friendly</option>
                <option value="Professional & Concise">Professional & Concise</option>
                <option value="Enthusiastic & Inspired">Enthusiastic & Inspired</option>
              </select>
            </div>

            <button
              onClick={handleGenerate}
              disabled={isLoading}
              className="w-full sm:w-auto px-6 py-3.5 bg-[#2C1A11] hover:bg-[#3D2619] text-[#FFFDF9] text-[10px] font-black uppercase tracking-widest rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50 shadow-xs"
            >
              {isLoading ? (
                <>
                  <div className="w-3.5 h-3.5 border-2 border-[#FDE68A] border-t-transparent rounded-full animate-spin"></div>
                  <span>Drafting Note...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-3.5 h-3.5 text-[#FDE68A]" />
                  <span>Generate Follow-Up</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Generated Result */}
        {result && (
          <div className="space-y-6 pt-6 border-t border-[#E5D9CC] animate-fade-in">
            {/* Format Selector Tabs */}
            <div className="flex items-center gap-2 bg-[#FAF6EE] p-1.5 border border-[#E5D9CC] rounded-xl">
              <button
                onClick={() => setActiveTab("email")}
                className={`flex-1 py-2 text-[10px] font-extrabold uppercase tracking-wider rounded-lg flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  activeTab === "email"
                    ? "bg-[#2C1A11] text-[#FFFDF9]"
                    : "text-[#6B5344] hover:text-[#2C1A11]"
                }`}
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Email Format</span>
              </button>

              <button
                onClick={() => setActiveTab("linkedin")}
                className={`flex-1 py-2 text-[10px] font-extrabold uppercase tracking-wider rounded-lg flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  activeTab === "linkedin"
                    ? "bg-[#2C1A11] text-[#FFFDF9]"
                    : "text-[#6B5344] hover:text-[#2C1A11]"
                }`}
              >
                <Linkedin className="w-3.5 h-3.5" />
                <span>LinkedIn Message</span>
              </button>
            </div>

            {/* Note Display Area */}
            <div className="bg-[#FAF6EE] p-6 border border-[#E5D9CC] rounded-2xl space-y-4">
              <pre className="text-xs text-[#2C1A11] font-sans whitespace-pre-wrap leading-relaxed">
                {activeTab === "email" ? result.email : result.linkedin}
              </pre>

              <div className="flex items-center justify-between pt-4 border-t border-[#E5D9CC]">
                {hasLoggedHistory ? (
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#B45309] bg-[#FEF3C7] border border-[#FDE68A] px-3 py-1.5 rounded-full flex items-center gap-1.5">
                    <History className="w-3.5 h-3.5 text-[#B45309]" />
                    <span>Saved to Chat History</span>
                  </span>
                ) : (
                  <span></span>
                )}

                <button
                  onClick={() =>
                    handleCopy(
                      activeTab === "email" ? result.email : result.linkedin,
                      activeTab
                    )
                  }
                  className="px-6 py-2.5 bg-[#D97706] hover:bg-[#B45309] text-white text-[10px] font-black uppercase tracking-widest rounded-xl flex items-center gap-2 transition-all cursor-pointer shadow-xs"
                >
                  {copiedType === activeTab ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-300" />
                      <span>Copied to Clipboard!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Message</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
