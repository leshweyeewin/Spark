export interface AgendaPhase {
  title: string;
  durationMinutes: number;
  description: string;
  keyGoal: string;
}

export interface QuestionItem {
  id: string;
  question: string;
  category: "Icebreaker" | "Career Story" | "Deep Insight" | "Future & Advice" | "Creative Curveball";
  whyItWorks: string;
  phaseIndex: number;
}

export interface CoffeePlan {
  id: string;
  createdAt: string;
  personRole: string;
  goal: string;
  duration: number;
  vibe: string;
  companyOrIndustry?: string;
  chatTitle: string;
  cozySummary: string;
  suggestedIcebreaker: {
    coffeePrompt: string;
    conversationOpener: string;
  };
  agendaPhases: AgendaPhase[];
  questions: QuestionItem[];
  cozyTips: string[];
  dosAndDonts: {
    dos: string[];
    donts: string[];
  };
  recommendedFollowupIdea: string;
}

export interface PresetScenario {
  id: string;
  title: string;
  role: string;
  goal: string;
  vibe: string;
  duration: number;
  topics: string;
  iconName: string;
  tagline: string;
}

export interface IcebreakerCard {
  id: string;
  category: "Coffee & Rituals" | "Career Pivots" | "Passions & Curiosity" | "Light Hearted";
  question: string;
  whyItWorks: string;
}

export interface TopicSuggestion {
  id: string;
  title: string;
  category: "Hobbies & Passions" | "Recent Experiences" | "Lighthearted Hypotheticals" | "Career & Curiosity";
  starter: string;
  followupQuestion?: string;
  whyItSparks: string;
  tags?: string[];
  source?: "curated" | "generated";
}

export interface ChatHistoryEntry {
  id: string;
  personRole: string;
  companyOrIndustry?: string;
  date: string;
  durationMinutes?: number;
  vibe?: string;
  vibeScore?: number; // 1 to 5 rating
  keyTakeaways?: string;
  outcomeTag?: "Met Potential Mentor" | "Got Referral / Intro" | "High Impact Insight" | "Casual Relationship" | "Collaborative Opportunity";
  chatTitle?: string;
  followupSnippet: string;
  fullFollowupEmail?: string;
}
