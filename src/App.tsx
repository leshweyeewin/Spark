import React, { useState, useEffect } from "react";
import { Navbar } from "./components/Navbar";
import { PlanGeneratorForm } from "./components/PlanGeneratorForm";
import { PlanDisplay } from "./components/PlanDisplay";
import { PocketMode } from "./components/PocketMode";
import { IcebreakerBank } from "./components/IcebreakerBank";
import { TopicSuggestions } from "./components/TopicSuggestions";
import { FollowupModal } from "./components/FollowupModal";
import { SavedPlansModal } from "./components/SavedPlansModal";
import { AtmosphereBuilderModal, AtmosphereOverlay, ATMOSPHERE_THEMES, AtmosphereTheme } from "./components/AtmosphereBuilder";
import { ChatHistoryView } from "./components/ChatHistoryView";
import { FloatingScratchpad } from "./components/FloatingScratchpad";
import { OnboardingGuideModal } from "./components/OnboardingGuideModal";
import { CoffeePlan, QuestionItem, ChatHistoryEntry } from "./types";
import { CoffeePlanRequest } from "./server/api";

const LOCAL_STORAGE_KEY = "spark_saved_coffee_plans_v1";
const HISTORY_STORAGE_KEY = "spark_chat_history_v1";
const ATMOSPHERE_KEY = "spark_atmosphere_theme_v1";
const OVERLAY_KEY = "spark_atmosphere_overlay_v1";

const SEED_CHAT_HISTORY: ChatHistoryEntry[] = [
  {
    id: "hist-1",
    personRole: "Staff Software Engineer",
    companyOrIndustry: "Stripe • Infrastructure",
    date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    durationMinutes: 30,
    vibe: "Warm & Mentorship",
    vibeScore: 5,
    keyTakeaways: "Received clear guidance on distributed consensus systems. Recommended reading 'Designing Data-Intensive Applications'. Offered to review my system architecture draft.",
    outcomeTag: "Met Potential Mentor",
    chatTitle: "Coffee Chat with Staff Engineer at Stripe",
    followupSnippet: "Thank you for the inspiring coffee chat today! Your breakdown of distributed systems latency trade-offs was eye-opening. I'll definitely check out the book recommendation.",
  },
  {
    id: "hist-2",
    personRole: "VP of Product",
    companyOrIndustry: "Design Systems Co.",
    date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    durationMinutes: 45,
    vibe: "Executive & Crisp",
    vibeScore: 5,
    keyTakeaways: "Learned how product metrics are evaluated at scale. Offered direct introduction to Sarah on the Growth team for an open Senior PM role.",
    outcomeTag: "Got Referral / Intro",
    chatTitle: "Coffee Chat with VP of Product",
    followupSnippet: "Loved our discussion on user-centric product discovery and metrics alignment. Thank you for offering to connect me with Sarah on the growth team!",
  },
  {
    id: "hist-3",
    personRole: "Senior AI Researcher",
    companyOrIndustry: "AI Labs • San Francisco",
    date: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
    durationMinutes: 30,
    vibe: "Creative & Loose",
    vibeScore: 4,
    keyTakeaways: "Explored novel agent evaluation strategies. Great advice on publishing open-source research benchmarks before applying.",
    outcomeTag: "High Impact Insight",
    chatTitle: "Coffee Chat with Senior AI Researcher",
    followupSnippet: "Thanks for taking time for coffee! Fascinating perspective on multimodal agent architectures. Looking forward to staying in touch as your team launches the new framework.",
  },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<"generator" | "topics" | "icebreakers" | "saved" | "pocket" | "history">("generator");
  const [activePlan, setActivePlan] = useState<CoffeePlan | null>(null);
  const [savedPlans, setSavedPlans] = useState<CoffeePlan[]>([]);
  const [chatHistory, setChatHistory] = useState<ChatHistoryEntry[]>(SEED_CHAT_HISTORY);
  const [isLoading, setIsLoading] = useState(false);
  const [isFollowupOpen, setIsFollowupOpen] = useState(false);
  const [followupNotes, setFollowupNotes] = useState("");
  const [pocketQuestions, setPocketQuestions] = useState<QuestionItem[]>([]);

  // Atmosphere State
  const [currentAtmosphere, setCurrentAtmosphere] = useState<AtmosphereTheme>(ATMOSPHERE_THEMES[0]);
  const [showOverlay, setShowOverlay] = useState<boolean>(true);
  const [isAtmosphereOpen, setIsAtmosphereOpen] = useState<boolean>(false);
  const [isGuideOpen, setIsGuideOpen] = useState<boolean>(false);

  // Load saved plans, chat history, and atmosphere preferences on mount
  useEffect(() => {
    try {
      const storedPlans = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (storedPlans) {
        setSavedPlans(JSON.parse(storedPlans));
      }

      const storedHistory = localStorage.getItem(HISTORY_STORAGE_KEY);
      if (storedHistory) {
        setChatHistory(JSON.parse(storedHistory));
      }

      const storedThemeId = localStorage.getItem(ATMOSPHERE_KEY);
      if (storedThemeId) {
        const found = ATMOSPHERE_THEMES.find((t) => t.id === storedThemeId);
        if (found) setCurrentAtmosphere(found);
      }

      const storedOverlay = localStorage.getItem(OVERLAY_KEY);
      if (storedOverlay !== null) {
        setShowOverlay(storedOverlay === "true");
      }
    } catch (e) {
      console.error("Failed to load saved state:", e);
    }
  }, []);

  const saveHistoryToStorage = (historyList: ChatHistoryEntry[]) => {
    setChatHistory(historyList);
    try {
      localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(historyList));
    } catch (e) {
      console.error("Failed to persist history:", e);
    }
  };

  const handleAddHistoryEntry = (entry: Omit<ChatHistoryEntry, "id">) => {
    const newEntry: ChatHistoryEntry = {
      ...entry,
      id: "hist-" + Date.now(),
    };
    const updated = [newEntry, ...chatHistory];
    saveHistoryToStorage(updated);
  };

  const handleDeleteHistoryEntry = (id: string) => {
    const updated = chatHistory.filter((item) => item.id !== id);
    saveHistoryToStorage(updated);
  };

  const handleUpdateHistoryEntry = (updatedEntry: ChatHistoryEntry) => {
    const updated = chatHistory.map((item) =>
      item.id === updatedEntry.id ? updatedEntry : item
    );
    saveHistoryToStorage(updated);
  };

  const handleSelectAtmosphere = (theme: AtmosphereTheme) => {
    setCurrentAtmosphere(theme);
    try {
      localStorage.setItem(ATMOSPHERE_KEY, theme.id);
    } catch (e) {
      console.error("Failed to persist theme:", e);
    }
  };

  const handleToggleOverlay = (enabled: boolean) => {
    setShowOverlay(enabled);
    try {
      localStorage.setItem(OVERLAY_KEY, String(enabled));
    } catch (e) {
      console.error("Failed to persist overlay option:", e);
    }
  };

  // Save to localStorage
  const savePlansToStorage = (plans: CoffeePlan[]) => {
    setSavedPlans(plans);
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(plans));
    } catch (e) {
      console.error("Failed to persist plans:", e);
    }
  };

  const handleGeneratePlan = async (reqData: CoffeePlanRequest) => {
    setIsLoading(true);
    try {
      const response = await fetch("/api/generate-plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(reqData),
      });

      const planData = await response.json();
      const newPlan: CoffeePlan = {
        ...planData,
        id: "plan-" + Date.now(),
        createdAt: new Date().toISOString(),
        personRole: reqData.personRole,
        goal: reqData.goal,
        duration: reqData.duration,
        vibe: reqData.vibe,
        companyOrIndustry: reqData.companyOrIndustry,
      };

      setActivePlan(newPlan);
      setActiveTab("generator");
    } catch (err) {
      console.error("Error generating coffee plan:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleToggleSavePlan = (planToSave: CoffeePlan) => {
    const exists = savedPlans.some((p) => p.id === planToSave.id);
    let updated: CoffeePlan[];
    if (exists) {
      updated = savedPlans.filter((p) => p.id !== planToSave.id);
    } else {
      updated = [planToSave, ...savedPlans];
    }
    savePlansToStorage(updated);
  };

  const handleDeletePlan = (id: string) => {
    const updated = savedPlans.filter((p) => p.id !== id);
    savePlansToStorage(updated);
  };

  const handleEnterPocketMode = (questions: QuestionItem[]) => {
    setPocketQuestions(questions);
    setActiveTab("pocket");
  };

  const handleAddToPocketFromTopics = (qItem: QuestionItem) => {
    setPocketQuestions((prev) => {
      const exists = prev.some((q) => q.id === qItem.id);
      if (exists) {
        return prev.filter((q) => q.id !== qItem.id);
      }
      return [...prev, qItem];
    });
  };

  const handleFinishAndDraftFollowup = (notes: string) => {
    setFollowupNotes(notes);
    setIsFollowupOpen(true);
  };

  const isCurrentPlanSaved = activePlan
    ? savedPlans.some((p) => p.id === activePlan.id)
    : false;

  return (
    <div className={`min-h-screen ${currentAtmosphere.bgClass} flex flex-col font-sans transition-colors duration-500 relative selection:bg-[#FDE68A] selection:text-[#2C1A11]`}>
      {/* Ambient Visual Overlay */}
      <AtmosphereOverlay overlayType={currentAtmosphere.overlayType} enabled={showOverlay} />

      {/* Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        savedCount={savedPlans.length}
        historyCount={chatHistory.length}
        hasActivePlan={!!activePlan}
        onOpenAtmosphere={() => setIsAtmosphereOpen(true)}
        onOpenGuide={() => setIsGuideOpen(true)}
        currentThemeName={currentAtmosphere.name}
        overlayType={currentAtmosphere.overlayType}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8">
        {activeTab === "generator" && (
          <div className="space-y-8">
            {activePlan ? (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <button
                    onClick={() => setActivePlan(null)}
                    className="text-xs text-[#B45309] font-bold uppercase tracking-wider hover:text-[#78350F] flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    ← Create Another Coffee Chat Plan
                  </button>
                </div>
                <PlanDisplay
                  plan={activePlan}
                  onSavePlan={handleToggleSavePlan}
                  isSaved={isCurrentPlanSaved}
                  onEnterPocketMode={handleEnterPocketMode}
                  onOpenFollowupModal={() => setIsFollowupOpen(true)}
                />
              </div>
            ) : (
              <PlanGeneratorForm
                onGenerate={handleGeneratePlan}
                isLoading={isLoading}
                onNavigateToTopics={() => setActiveTab("topics")}
                onOpenGuide={() => setIsGuideOpen(true)}
              />
            )}
          </div>
        )}

        {activeTab === "topics" && (
          <TopicSuggestions
            activePlan={activePlan}
            onAddToPocket={handleAddToPocketFromTopics}
            pocketQuestionIds={pocketQuestions.map((q) => q.id)}
          />
        )}

        {activeTab === "icebreakers" && <IcebreakerBank />}

        {activeTab === "pocket" && activePlan && (
          <PocketMode
            plan={activePlan}
            selectedQuestions={pocketQuestions.length > 0 ? pocketQuestions : activePlan.questions}
            onExit={() => setActiveTab("generator")}
            onFinishAndDraftFollowup={handleFinishAndDraftFollowup}
          />
        )}

        {activeTab === "saved" && (
          <SavedPlansModal
            savedPlans={savedPlans}
            onSelectPlan={(plan) => {
              setActivePlan(plan);
              setActiveTab("generator");
            }}
            onDeletePlan={handleDeletePlan}
            onClose={() => setActiveTab("generator")}
          />
        )}

        {activeTab === "history" && (
          <ChatHistoryView
            history={chatHistory}
            onAddHistoryEntry={handleAddHistoryEntry}
            onDeleteHistoryEntry={handleDeleteHistoryEntry}
            onUpdateHistoryEntry={handleUpdateHistoryEntry}
            onStartNewChat={() => {
              setActivePlan(null);
              setActiveTab("generator");
            }}
          />
        )}
      </main>

      {/* Follow Up Note Modal */}
      <FollowupModal
        isOpen={isFollowupOpen}
        onClose={() => setIsFollowupOpen(false)}
        personRole={activePlan?.personRole || "Mentor"}
        companyOrIndustry={activePlan?.companyOrIndustry}
        initialNotes={followupNotes}
        onSaveToHistory={handleAddHistoryEntry}
      />

      {/* Atmosphere Builder Modal */}
      <AtmosphereBuilderModal
        isOpen={isAtmosphereOpen}
        onClose={() => setIsAtmosphereOpen(false)}
        currentThemeId={currentAtmosphere.id}
        onSelectTheme={handleSelectAtmosphere}
        showOverlayAnimation={showOverlay}
        onToggleOverlay={handleToggleOverlay}
      />

      {/* Onboarding & Workflow Guide Modal */}
      <OnboardingGuideModal
        isOpen={isGuideOpen}
        onClose={() => setIsGuideOpen(false)}
        onNavigateTab={(tab) => {
          setActiveTab(tab);
          setIsGuideOpen(false);
        }}
        onStartPlanning={() => {
          setActivePlan(null);
          setActiveTab("generator");
        }}
      />

      {/* Floating Scratchpad Widget */}
      <FloatingScratchpad
        onSendToFollowup={(notesText) => {
          setFollowupNotes(notesText);
          setIsFollowupOpen(true);
        }}
      />

      {/* Footer */}
      <footer className="border-t border-[#E5D9CC] bg-[#FFFDF9] py-8 text-[#6B5344] text-xs">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 font-sans">
          <div className="flex items-center gap-3">
            <span className="font-serif font-black text-sm text-[#2C1A11] tracking-wide">SPARK</span>
            <span className="text-[10px] uppercase tracking-widest text-[#B45309] bg-[#FEF3C7] border border-[#FDE68A] px-2 py-0.5 rounded-full font-bold">
              The Cozy Coffee Chat Helper
            </span>
          </div>
          <p className="text-[11px] text-[#6B5344]">
            Crafted for warm, authentic, non-transactional networking & real connections.
          </p>
        </div>
      </footer>
    </div>
  );
}
