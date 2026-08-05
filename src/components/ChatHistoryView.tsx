import React, { useState } from "react";
import {
  History,
  Calendar,
  Clock,
  Building2,
  UserCheck,
  MessageSquare,
  Copy,
  Check,
  Trash2,
  Plus,
  Sparkles,
  X,
  Search,
  ChevronDown,
  ChevronUp,
  Star,
  TrendingUp,
  Award,
  Lightbulb,
  Tag,
  BarChart3,
  LineChart as LineIcon,
} from "lucide-react";
import { NetworkingGoalTracker } from "./NetworkingGoalTracker";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { ChatHistoryEntry } from "../types";

interface ChatHistoryViewProps {
  history: ChatHistoryEntry[];
  onAddHistoryEntry: (entry: Omit<ChatHistoryEntry, "id">) => void;
  onDeleteHistoryEntry: (id: string) => void;
  onStartNewChat: () => void;
  onUpdateHistoryEntry?: (updatedEntry: ChatHistoryEntry) => void;
}

export const ChatHistoryView: React.FC<ChatHistoryViewProps> = ({
  history,
  onAddHistoryEntry,
  onDeleteHistoryEntry,
  onStartNewChat,
  onUpdateHistoryEntry,
}) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [isLogModalOpen, setIsLogModalOpen] = useState(false);
  const [chartType, setChartType] = useState<"area" | "bar">("area");

  // New entry form state
  const [personRole, setPersonRole] = useState("");
  const [company, setCompany] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [duration, setDuration] = useState(30);
  const [vibe, setVibe] = useState("Warm & Mentorship");
  const [vibeScore, setVibeScore] = useState(5);
  const [keyTakeaways, setKeyTakeaways] = useState("");
  const [outcomeTag, setOutcomeTag] = useState<
    | "Met Potential Mentor"
    | "Got Referral / Intro"
    | "High Impact Insight"
    | "Casual Relationship"
    | "Collaborative Opportunity"
  >("High Impact Insight");
  const [followupSnippet, setFollowupSnippet] = useState("");

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!personRole.trim()) return;

    onAddHistoryEntry({
      personRole,
      companyOrIndustry: company || undefined,
      date: date || new Date().toISOString(),
      durationMinutes: duration,
      vibe,
      vibeScore,
      keyTakeaways: keyTakeaways || undefined,
      outcomeTag,
      chatTitle: `Coffee Chat with ${personRole}`,
      followupSnippet:
        followupSnippet ||
        "Thank you for the wonderful coffee chat and sharing your valuable industry insights!",
    });

    // Reset
    setPersonRole("");
    setCompany("");
    setKeyTakeaways("");
    setFollowupSnippet("");
    setVibeScore(5);
    setIsLogModalOpen(false);
  };

  const handleScoreChange = (item: ChatHistoryEntry, newScore: number) => {
    if (onUpdateHistoryEntry) {
      onUpdateHistoryEntry({
        ...item,
        vibeScore: newScore,
      });
    }
  };

  const filteredHistory = history.filter((item) => {
    const q = searchTerm.toLowerCase();
    return (
      item.personRole.toLowerCase().includes(q) ||
      (item.companyOrIndustry &&
        item.companyOrIndustry.toLowerCase().includes(q)) ||
      (item.followupSnippet && item.followupSnippet.toLowerCase().includes(q)) ||
      (item.keyTakeaways && item.keyTakeaways.toLowerCase().includes(q)) ||
      (item.vibe && item.vibe.toLowerCase().includes(q))
    );
  });

  const totalMinutes = history.reduce(
    (acc, curr) => acc + (curr.durationMinutes || 30),
    0
  );
  const totalHours = (totalMinutes / 60).toFixed(1);

  // Vibe Score Calculations
  const scoredChats = history.filter((h) => typeof h.vibeScore === "number");
  const avgVibeScore =
    scoredChats.length > 0
      ? (
          scoredChats.reduce((acc, curr) => acc + (curr.vibeScore || 0), 0) /
          scoredChats.length
        ).toFixed(1)
      : "5.0";

  // Recharts trend data chronologically
  const chartData = [...history]
    .sort(
      (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
    )
    .map((item) => {
      const d = new Date(item.date);
      return {
        date: d.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
        score: item.vibeScore || 5,
        role: item.personRole,
        company: item.companyOrIndustry,
        keyTakeaways: item.keyTakeaways,
        outcomeTag: item.outcomeTag,
      };
    });

  const renderChartTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-[#2C1A11] text-[#FFFDF9] p-3.5 rounded-2xl text-xs space-y-2 shadow-2xl border border-[#4A3020] max-w-xs animate-fade-in z-50">
          <div className="flex items-start justify-between gap-2 border-b border-[#4A3020] pb-2">
            <div>
              <p className="font-serif font-black text-sm text-[#FDE68A] leading-tight">
                {data.role}
              </p>
              {data.company && (
                <p className="text-[10px] text-[#E5D9CC] font-sans">
                  {data.company}
                </p>
              )}
            </div>
            <div className="flex items-center gap-1 text-[#FDE68A] font-extrabold bg-[#3D2619] px-2 py-1 rounded-lg border border-[#6B5344] shrink-0">
              <Star className="w-3 h-3 fill-[#FDE68A] text-[#FDE68A]" />
              <span>{data.score}/5</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] text-[#E5D9CC]">
            <span className="font-mono">{data.date}</span>
            {data.outcomeTag && (
              <span className="text-[#FDE68A] font-bold bg-[#3D2619] px-2 py-0.5 rounded-full border border-[#4A3020]">
                {data.outcomeTag}
              </span>
            )}
          </div>

          {data.keyTakeaways ? (
            <div className="pt-1 border-t border-[#4A3020]/70 space-y-1">
              <div className="text-[9px] font-extrabold uppercase tracking-widest text-[#FDE68A] flex items-center gap-1">
                <Lightbulb className="w-3 h-3 text-[#FDE68A]" />
                <span>Key Takeaways</span>
              </div>
              <p className="text-[11px] text-[#FAF6EE] leading-relaxed line-clamp-3 font-sans italic bg-[#1E110A]/60 p-2 rounded-lg border border-[#3D2619]">
                "{data.keyTakeaways}"
              </p>
            </div>
          ) : (
            <div className="pt-1 border-t border-[#4A3020]/70 text-[10px] text-[#E5D9CC]/70 italic">
              No key takeaways logged for this session.
            </div>
          )}
        </div>
      );
    }
    return null;
  };

  // Outcome tags tally
  const initialOutcomes: Record<string, number> = {};
  const outcomesCount = history.reduce((acc, curr) => {
    const tag = curr.outcomeTag || "High Impact Insight";
    acc[tag] = (acc[tag] || 0) + 1;
    return acc;
  }, initialOutcomes);

  return (
    <div className="space-y-8 max-w-4xl mx-auto animate-fade-in">
      {/* Header Banner */}
      <div className="bg-[#FFFDF9] border border-[#E5D9CC] rounded-3xl p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xs">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#B45309] bg-[#FEF3C7] px-3 py-1 rounded-full border border-[#FDE68A] w-fit">
            <History className="w-3.5 h-3.5 text-[#B45309]" />
            <span>Connection History & Effectiveness ({history.length})</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-serif font-black text-[#2C1A11] tracking-tight">
            Coffee Chat History
          </h1>
          <p className="text-xs text-[#6B5344] font-sans">
            Track Vibe Scores, log key takeaways, and monitor your networking effectiveness over time.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => setIsLogModalOpen(true)}
            className="px-4 py-3 bg-[#FAF6EE] hover:bg-[#FEF3C7] text-[#2C1A11] border border-[#E5D9CC] hover:border-[#FDE68A] text-[10px] uppercase tracking-wider font-extrabold rounded-xl flex items-center gap-2 transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4 text-[#B45309]" />
            <span>Log Past Chat</span>
          </button>

          <button
            onClick={onStartNewChat}
            className="px-5 py-3 bg-[#2C1A11] hover:bg-[#3D2619] text-[#FFFDF9] text-[10px] uppercase tracking-widest font-black rounded-xl flex items-center gap-2 transition-all cursor-pointer shadow-xs"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#FDE68A]" />
            <span>Plan New Chat</span>
          </button>
        </div>
      </div>

      {/* Networking Goal Tracker (Monthly Progress Relative to History) */}
      <NetworkingGoalTracker history={history} onPlanNewChat={onStartNewChat} />

      {/* Networking Effectiveness & Vibe Score Trends Dashboard */}
      {history.length > 0 && (
        <div className="bg-[#FFFDF9] border border-[#E5D9CC] rounded-3xl p-6 sm:p-8 space-y-6 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E5D9CC] pb-4">
            <div className="space-y-1">
              <span className="text-[10px] uppercase tracking-[0.2em] font-extrabold text-[#B45309] flex items-center gap-1.5">
                <TrendingUp className="w-3.5 h-3.5 text-[#B45309]" />
                Analytics & Trend Metrics
              </span>
              <h2 className="font-serif font-black text-2xl text-[#2C1A11]">
                Networking Effectiveness
              </h2>
            </div>

            {/* Average Rating Score Card */}
            <div className="bg-[#FAF6EE] border border-[#E5D9CC] px-4 py-3 rounded-2xl flex items-center gap-3">
              <div className="p-2 bg-[#FEF3C7] rounded-xl border border-[#FDE68A]">
                <Star className="w-5 h-5 fill-[#B45309] text-[#B45309]" />
              </div>
              <div>
                <span className="text-[9px] uppercase tracking-widest font-extrabold text-[#6B5344] block">
                  Avg Vibe Score
                </span>
                <div className="flex items-center gap-2">
                  <span className="font-serif font-black text-xl text-[#2C1A11]">
                    {avgVibeScore}
                  </span>
                  <span className="text-xs text-[#6B5344] font-mono">/ 5.0</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Vibe Score Trendline / Bar Chart */}
            <div className="lg:col-span-2 space-y-3 bg-[#FAF6EE]/70 p-4 sm:p-5 rounded-2xl border border-[#E5D9CC]">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#2C1A11] flex items-center gap-1.5">
                  <TrendingUp className="w-3.5 h-3.5 text-[#B45309]" />
                  Vibe Score Timeline Trend
                </span>

                <div className="flex items-center gap-2">
                  <div className="flex items-center bg-[#E5D9CC]/50 p-1 rounded-lg border border-[#E5D9CC]">
                    <button
                      onClick={() => setChartType("area")}
                      className={`px-2.5 py-1 text-[10px] font-extrabold rounded-md flex items-center gap-1 transition-all cursor-pointer ${
                        chartType === "area"
                          ? "bg-[#2C1A11] text-[#FFFDF9] shadow-xs"
                          : "text-[#6B5344] hover:text-[#2C1A11]"
                      }`}
                    >
                      <LineIcon className="w-3 h-3 text-[#FDE68A]" />
                      <span>Line</span>
                    </button>
                    <button
                      onClick={() => setChartType("bar")}
                      className={`px-2.5 py-1 text-[10px] font-extrabold rounded-md flex items-center gap-1 transition-all cursor-pointer ${
                        chartType === "bar"
                          ? "bg-[#2C1A11] text-[#FFFDF9] shadow-xs"
                          : "text-[#6B5344] hover:text-[#2C1A11]"
                      }`}
                    >
                      <BarChart3 className="w-3 h-3 text-[#FDE68A]" />
                      <span>Bar</span>
                    </button>
                  </div>
                  <span className="text-[10px] text-[#6B5344] font-mono hidden sm:inline">
                    1 - 5 Stars
                  </span>
                </div>
              </div>

              <div className="h-44 w-full pt-2">
                <ResponsiveContainer width="100%" height="100%">
                  {chartType === "area" ? (
                    <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <defs>
                        <linearGradient id="vibeGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#B45309" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="#B45309" stopOpacity={0.0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E5D9CC" vertical={false} />
                      <XAxis
                        dataKey="date"
                        tick={{ fontSize: 10, fill: "#6B5344" }}
                        axisLine={{ stroke: "#E5D9CC" }}
                      />
                      <YAxis
                        domain={[1, 5]}
                        ticks={[1, 2, 3, 4, 5]}
                        tick={{ fontSize: 10, fill: "#6B5344" }}
                        axisLine={{ stroke: "#E5D9CC" }}
                      />
                      <Tooltip content={renderChartTooltip} />
                      <Area
                        type="monotone"
                        dataKey="score"
                        stroke="#B45309"
                        strokeWidth={3}
                        fillOpacity={1}
                        fill="url(#vibeGradient)"
                        dot={{ fill: "#B45309", r: 4, strokeWidth: 2, stroke: "#FFFDF9" }}
                      />
                    </AreaChart>
                  ) : (
                    <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E5D9CC" vertical={false} />
                      <XAxis
                        dataKey="date"
                        tick={{ fontSize: 10, fill: "#6B5344" }}
                        axisLine={{ stroke: "#E5D9CC" }}
                      />
                      <YAxis
                        domain={[0, 5]}
                        ticks={[1, 2, 3, 4, 5]}
                        tick={{ fontSize: 10, fill: "#6B5344" }}
                        axisLine={{ stroke: "#E5D9CC" }}
                      />
                      <Tooltip content={renderChartTooltip} />
                      <Bar dataKey="score" radius={[6, 6, 0, 0]} maxBarSize={32}>
                        {chartData.map((entry, index) => (
                          <Cell
                            key={`cell-${index}`}
                            fill={entry.score >= 4 ? "#B45309" : "#D97706"}
                          />
                        ))}
                      </Bar>
                    </BarChart>
                  )}
                </ResponsiveContainer>
              </div>
            </div>

            {/* Primary Outcomes Tally */}
            <div className="space-y-3 bg-[#FAF6EE]/70 p-4 sm:p-5 rounded-2xl border border-[#E5D9CC] flex flex-col justify-between">
              <div className="space-y-1">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#2C1A11] flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5 text-[#B45309]" />
                  Primary Networking Outcomes
                </span>
                <p className="text-[11px] text-[#6B5344]">
                  Key results unlocked from your coffee conversations.
                </p>
              </div>

              <div className="space-y-2 pt-2">
                {Object.entries(outcomesCount).map(([tag, count]) => (
                  <div
                    key={tag}
                    className="flex items-center justify-between p-2 rounded-xl bg-white border border-[#E5D9CC] text-xs"
                  >
                    <span className="font-bold text-[#2C1A11] text-[11px] truncate">{tag}</span>
                    <span className="bg-[#FEF3C7] text-[#78350F] border border-[#FDE68A] px-2 py-0.5 rounded-full font-black text-[10px]">
                      {count} {count === 1 ? "Chat" : "Chats"}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Summary Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-[#FFFDF9] border border-[#E5D9CC] rounded-2xl p-5 flex items-center gap-4">
          <div className="w-10 h-10 bg-[#FEF3C7] text-[#78350F] rounded-xl flex items-center justify-center shrink-0 border border-[#FDE68A]">
            <UserCheck className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-widest font-extrabold text-[#6B5344] block">
              Total Connections
            </span>
            <span className="font-serif font-black text-2xl text-[#2C1A11]">
              {history.length} {history.length === 1 ? "Chat" : "Chats"}
            </span>
          </div>
        </div>

        <div className="bg-[#FFFDF9] border border-[#E5D9CC] rounded-2xl p-5 flex items-center gap-4">
          <div className="w-10 h-10 bg-[#FEF3C7] text-[#78350F] rounded-xl flex items-center justify-center shrink-0 border border-[#FDE68A]">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-widest font-extrabold text-[#6B5344] block">
              Time Invested
            </span>
            <span className="font-serif font-black text-2xl text-[#2C1A11]">
              {totalHours} hrs ({totalMinutes}m)
            </span>
          </div>
        </div>

        <div className="bg-[#FFFDF9] border border-[#E5D9CC] rounded-2xl p-5 flex items-center gap-4">
          <div className="w-10 h-10 bg-[#FEF3C7] text-[#78350F] rounded-xl flex items-center justify-center shrink-0 border border-[#FDE68A]">
            <MessageSquare className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-widest font-extrabold text-[#6B5344] block">
              Follow-ups Sent
            </span>
            <span className="font-serif font-black text-2xl text-[#2C1A11]">
              {history.filter((h) => !!h.followupSnippet).length} Notes
            </span>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      {history.length > 0 && (
        <div className="relative">
          <Search className="w-4 h-4 text-[#6B5344] absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search past chats by person, company, takeaways, or note snippet..."
            className="w-full pl-11 pr-4 py-3 bg-[#FFFDF9] border border-[#E5D9CC] rounded-2xl text-xs text-[#2C1A11] focus:outline-none focus:border-[#2C1A11] placeholder:text-[#6B5344]/50 font-sans shadow-xs transition-all"
          />
        </div>
      )}

      {/* Timeline List */}
      {filteredHistory.length === 0 ? (
        <div className="bg-[#FFFDF9] border border-dashed border-[#E5D9CC] rounded-3xl p-12 text-center space-y-4">
          <div className="w-12 h-12 bg-[#FAF6EE] text-[#B45309] rounded-2xl flex items-center justify-center mx-auto border border-[#E5D9CC]">
            <History className="w-6 h-6" />
          </div>
          <h3 className="font-serif font-bold text-xl text-[#2C1A11]">
            {history.length === 0
              ? "No chat history recorded yet"
              : "No matching coffee chats found"}
          </h3>
          <p className="text-xs text-[#6B5344] max-w-sm mx-auto font-sans">
            {history.length === 0
              ? "Complete a coffee chat session or draft a thank-you note to log it automatically in your timeline."
              : "Try adjusting your search query."}
          </p>
          {history.length === 0 && (
            <button
              onClick={() => setIsLogModalOpen(true)}
              className="mt-2 inline-flex items-center gap-2 px-5 py-2.5 bg-[#2C1A11] text-[#FFFDF9] text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-[#3D2619] transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4 text-[#FDE68A]" />
              <span>Log Your First Chat</span>
            </button>
          )}
        </div>
      ) : (
        <div className="relative pl-6 sm:pl-8 space-y-8 before:absolute before:left-3 sm:before:left-4 before:top-3 before:bottom-3 before:w-0.5 before:bg-[#E5D9CC]">
          {filteredHistory.map((item) => {
            const isExpanded = expandedId === item.id;
            const formattedDate = new Date(item.date).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            });
            const currentScore = item.vibeScore || 5;

            return (
              <div key={item.id} className="relative group animate-fade-in">
                {/* Timeline Node */}
                <div className="absolute -left-6 sm:-left-8 top-1.5 w-6 h-6 rounded-full bg-[#FFFDF9] border-2 border-[#B45309] flex items-center justify-center text-[#B45309] shadow-xs group-hover:bg-[#FEF3C7] transition-colors">
                  <div className="w-2 h-2 rounded-full bg-[#B45309]" />
                </div>

                {/* Timeline Card */}
                <div className="bg-[#FFFDF9] border border-[#E5D9CC] hover:border-[#2C1A11] rounded-2xl p-6 space-y-5 transition-all shadow-xs">
                  {/* Top Header Row */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E5D9CC] pb-4">
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#B45309] bg-[#FEF3C7] px-2.5 py-0.5 rounded-full border border-[#FDE68A]">
                          {item.personRole}
                        </span>
                        {item.companyOrIndustry && (
                          <span className="text-[10px] font-bold text-[#6B5344] bg-[#FAF6EE] px-2.5 py-0.5 rounded-full border border-[#E5D9CC] flex items-center gap-1">
                            <Building2 className="w-3 h-3 text-[#B45309]" />
                            {item.companyOrIndustry}
                          </span>
                        )}
                        {item.outcomeTag && (
                          <span className="text-[10px] font-extrabold text-[#78350F] bg-[#FEF3C7] px-2.5 py-0.5 rounded-full border border-[#FDE68A] flex items-center gap-1">
                            <Tag className="w-3 h-3 text-[#B45309]" />
                            {item.outcomeTag}
                          </span>
                        )}
                      </div>

                      <h3 className="font-serif font-bold text-lg sm:text-xl text-[#2C1A11]">
                        {item.chatTitle || `Coffee Chat with ${item.personRole}`}
                      </h3>
                    </div>

                    <div className="flex flex-col items-start sm:items-end gap-1.5 shrink-0">
                      <div className="flex items-center gap-3 text-xs text-[#6B5344] font-sans">
                        <span className="flex items-center gap-1 font-bold">
                          <Calendar className="w-3.5 h-3.5 text-[#B45309]" />
                          {formattedDate}
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-[#B45309]" />
                          {item.durationMinutes || 30}m
                        </span>
                      </div>

                      {/* Interactive Vibe Score Stars */}
                      <div className="flex items-center gap-1 bg-[#FAF6EE] px-2.5 py-1 rounded-lg border border-[#E5D9CC]">
                        <span className="text-[9px] font-extrabold uppercase tracking-wider text-[#6B5344] mr-1">
                          Vibe Score:
                        </span>
                        {[1, 2, 3, 4, 5].map((s) => (
                          <button
                            key={s}
                            onClick={() => handleScoreChange(item, s)}
                            className="p-0.5 transition-transform hover:scale-125 cursor-pointer"
                            title={`Rate ${s} stars`}
                          >
                            <Star
                              className={`w-3.5 h-3.5 ${
                                s <= currentScore
                                  ? "fill-[#B45309] text-[#B45309]"
                                  : "text-[#E5D9CC]"
                              }`}
                            />
                          </button>
                        ))}
                        <span className="text-[10px] font-bold text-[#2C1A11] ml-1 font-mono">
                          {currentScore}/5
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Key Takeaways Highlight Box */}
                  {item.keyTakeaways && (
                    <div className="bg-[#FFFDF9] p-4 rounded-xl border border-[#FDE68A] bg-[#FEF3C7]/30 space-y-1.5">
                      <div className="text-[9px] font-extrabold uppercase tracking-widest text-[#B45309] flex items-center gap-1">
                        <Lightbulb className="w-3.5 h-3.5 text-[#B45309]" />
                        <span>Key Discussion Takeaways</span>
                      </div>
                      <p className="text-xs text-[#2C1A11] leading-relaxed font-sans font-medium">
                        {item.keyTakeaways}
                      </p>
                    </div>
                  )}

                  {/* Follow-up Note Snippet Box */}
                  <div className="bg-[#FAF6EE] p-4 rounded-xl border border-[#E5D9CC] space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] font-extrabold uppercase tracking-widest text-[#B45309] flex items-center gap-1">
                        <MessageSquare className="w-3 h-3" />
                        Follow-Up Note Sent
                      </span>

                      <button
                        onClick={() => handleCopy(item.followupSnippet, item.id)}
                        className="text-[10px] font-extrabold uppercase tracking-wider text-[#2C1A11] hover:text-[#B45309] flex items-center gap-1 transition-colors cursor-pointer"
                        title="Copy note text"
                      >
                        {copiedId === item.id ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-600" />
                            <span className="text-emerald-700">Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>

                    <p
                      className={`text-xs text-[#2C1A11] leading-relaxed font-sans ${
                        isExpanded ? "" : "line-clamp-2"
                      }`}
                    >
                      "{item.followupSnippet}"
                    </p>

                    {item.followupSnippet.length > 120 && (
                      <button
                        onClick={() =>
                          setExpandedId(isExpanded ? null : item.id)
                        }
                        className="text-[10px] uppercase font-extrabold tracking-wider text-[#B45309] hover:text-[#78350F] flex items-center gap-1 pt-1 cursor-pointer"
                      >
                        <span>{isExpanded ? "Show Less" : "Read Full Note"}</span>
                        {isExpanded ? (
                          <ChevronUp className="w-3 h-3" />
                        ) : (
                          <ChevronDown className="w-3 h-3" />
                        )}
                      </button>
                    )}
                  </div>

                  {/* Bottom Action Footer */}
                  <div className="flex items-center justify-end pt-1">
                    <button
                      onClick={() => onDeleteHistoryEntry(item.id)}
                      className="text-rose-700 hover:text-rose-900 text-[10px] uppercase font-bold tracking-wider flex items-center gap-1 transition-colors cursor-pointer"
                      title="Delete log"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Remove Entry</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Manual Log Modal */}
      {isLogModalOpen && (
        <div className="fixed inset-0 z-50 bg-[#2C1A11]/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-[#FFFDF9] border border-[#E5D9CC] rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-6 relative max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E5D9CC] pb-4">
              <div className="space-y-1">
                <span className="text-[10px] uppercase tracking-[0.2em] font-extrabold text-[#B45309] bg-[#FEF3C7] px-2.5 py-0.5 rounded-full border border-[#FDE68A]">
                  Manual Log
                </span>
                <h3 className="font-serif font-black text-2xl text-[#2C1A11]">
                  Log Coffee Chat & Rate Vibe
                </h3>
              </div>
              <button
                onClick={() => setIsLogModalOpen(false)}
                className="p-2 text-[#6B5344] hover:text-[#2C1A11] rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-extrabold uppercase tracking-wider text-[#2C1A11] block">
                  Person's Role / Title *
                </label>
                <input
                  type="text"
                  required
                  value={personRole}
                  onChange={(e) => setPersonRole(e.target.value)}
                  placeholder="e.g. Senior Product Designer, AI Researcher"
                  className="w-full p-3 bg-[#FAF6EE] border border-[#E5D9CC] rounded-xl text-xs text-[#2C1A11] focus:outline-none focus:border-[#2C1A11] font-sans"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-extrabold uppercase tracking-wider text-[#2C1A11] block">
                    Company / Industry
                  </label>
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="e.g. Figma, Tech"
                    className="w-full p-3 bg-[#FAF6EE] border border-[#E5D9CC] rounded-xl text-xs text-[#2C1A11] focus:outline-none focus:border-[#2C1A11] font-sans"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-extrabold uppercase tracking-wider text-[#2C1A11] block">
                    Date of Chat
                  </label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full p-3 bg-[#FAF6EE] border border-[#E5D9CC] rounded-xl text-xs text-[#2C1A11] focus:outline-none focus:border-[#2C1A11] font-sans"
                  />
                </div>
              </div>

              {/* Vibe Rating & Outcome Selector */}
              <div className="p-4 bg-[#FAF6EE] border border-[#E5D9CC] rounded-xl space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-[10px] font-extrabold uppercase tracking-wider text-[#2C1A11]">
                    Vibe Score Rating (1 - 5 Stars)
                  </label>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setVibeScore(s)}
                        className="p-1 cursor-pointer"
                      >
                        <Star
                          className={`w-4 h-4 ${
                            s <= vibeScore
                              ? "fill-[#B45309] text-[#B45309]"
                              : "text-[#E5D9CC]"
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-extrabold uppercase tracking-wider text-[#2C1A11] block">
                    Primary Networking Outcome
                  </label>
                  <select
                    value={outcomeTag}
                    onChange={(e) => setOutcomeTag(e.target.value as any)}
                    className="w-full p-2.5 bg-white border border-[#E5D9CC] rounded-lg text-xs font-bold text-[#2C1A11] focus:outline-none focus:border-[#2C1A11]"
                  >
                    <option value="Met Potential Mentor">Met Potential Mentor</option>
                    <option value="Got Referral / Intro">Got Referral / Intro</option>
                    <option value="High Impact Insight">High Impact Insight</option>
                    <option value="Casual Relationship">Casual Relationship</option>
                    <option value="Collaborative Opportunity">Collaborative Opportunity</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-extrabold uppercase tracking-wider text-[#2C1A11] block">
                  Key Takeaways / Main Learnings
                </label>
                <textarea
                  value={keyTakeaways}
                  onChange={(e) => setKeyTakeaways(e.target.value)}
                  placeholder="e.g. Great advice on transitioning into AI product design. Offered to introduce me to team manager."
                  rows={2}
                  className="w-full p-3 bg-[#FAF6EE] border border-[#E5D9CC] rounded-xl text-xs text-[#2C1A11] focus:outline-none focus:border-[#2C1A11] font-sans resize-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-extrabold uppercase tracking-wider text-[#2C1A11] block">
                  Follow-up Note Snippet
                </label>
                <textarea
                  value={followupSnippet}
                  onChange={(e) => setFollowupSnippet(e.target.value)}
                  placeholder="e.g. Thanks for recommending the podcast episode on scaling teams! Great advice on interviewing."
                  rows={2}
                  className="w-full p-3 bg-[#FAF6EE] border border-[#E5D9CC] rounded-xl text-xs text-[#2C1A11] focus:outline-none focus:border-[#2C1A11] font-sans resize-none"
                />
              </div>

              <div className="pt-4 flex justify-end gap-3 border-t border-[#E5D9CC]">
                <button
                  type="button"
                  onClick={() => setIsLogModalOpen(false)}
                  className="px-4 py-2 text-[10px] font-extrabold uppercase tracking-wider text-[#6B5344] hover:text-[#2C1A11] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-[#2C1A11] hover:bg-[#3D2619] text-[#FFFDF9] text-[10px] font-black uppercase tracking-widest rounded-xl transition-all cursor-pointer shadow-xs"
                >
                  Save Log
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
