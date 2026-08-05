import { PresetScenario, IcebreakerCard, TopicSuggestion } from "../types";

export const PRESET_SCENARIOS: PresetScenario[] = [
  {
    id: "mentor-1on1",
    title: "Mentorship & Career Advice",
    role: "Senior Director / Mentor",
    goal: "Seek long-term perspective on career progression and leadership skills",
    vibe: "Warm & Reflective",
    duration: 30,
    topics: "Leadership growth, navigating ambiguity, work-life integration",
    iconName: "Compass",
    tagline: "Uncover wisdom for long-term growth and high-impact decision making."
  },
  {
    id: "career-pivot",
    title: "Career Transition & Industry Swap",
    role: "Product Leader in AI / Tech",
    goal: "Understand transition path into a new industry or discipline",
    vibe: "Curious & Direct",
    duration: 30,
    topics: "Skill translation, industry trends, common onboarding pitfalls",
    iconName: "Sparkles",
    tagline: "Build confidence when pivoting disciplines or entering a new sector."
  },
  {
    id: "alumni-network",
    title: "Alumni / Peer Networking",
    role: "University Alumni / Fellow Practitioner",
    goal: "Connect organically over shared background and explore mutual interests",
    vibe: "Warm & Casual",
    duration: 15,
    topics: "Shared university memories, current projects, community recommendations",
    iconName: "GraduationCap",
    tagline: "A low-pressure, friendly catch-up to widen your genuine network."
  },
  {
    id: "first-manager-1on1",
    title: "First 1-on-1 with New Manager",
    role: "Engineering / Product Manager",
    goal: "Align on communication preferences, team priorities, and mutual expectations",
    vibe: "Structured & Inspiring",
    duration: 45,
    topics: "Working styles, feedback cadence, 90-day team goals",
    iconName: "Users",
    tagline: "Establish trust and smooth collaboration from day one."
  },
  {
    id: "founder-chat",
    title: "Founder / Early Startup Chat",
    role: "Startup Founder / Co-creator",
    goal: "Understand 0-to-1 building, early traction, and product philosophy",
    vibe: "Energetic & Forward-Looking",
    duration: 30,
    topics: "First 100 users, product-market fit, founder lessons learned",
    iconName: "Zap",
    tagline: "Dive into entrepreneurial grit, creativity, and execution tactics."
  },
  {
    id: "informational-interview",
    title: "Company Culture & Team Insight",
    role: "Senior Staff Engineer / Designer",
    goal: "Learn authentic day-in-the-life realities and team dynamics",
    vibe: "Warm & Honest",
    duration: 20,
    topics: "Cross-functional collaboration, team rituals, growth opportunities",
    iconName: "Coffee",
    tagline: "Get an unfiltered look into team culture and day-to-day rituals."
  }
];

export const ICEBREAKER_BANK: IcebreakerCard[] = [
  {
    id: "ice-1",
    category: "Coffee & Rituals",
    question: "What's your go-to beverage order when you're settling in for a focused afternoon?",
    whyItWorks: "Lightweight, relatable, and sets a cozy, human tone right away."
  },
  {
    id: "ice-2",
    category: "Coffee & Rituals",
    question: "Are you a morning coffee person or an afternoon tea enthusiast?",
    whyItWorks: "Fun icebreaker that leads into daily habits and productivity rhythms."
  },
  {
    id: "ice-3",
    category: "Passions & Curiosity",
    question: "What's a project or topic outside of work that you've been rabbit-holing on recently?",
    whyItWorks: "People love sharing genuine personal passions; reveals authentic personality."
  },
  {
    id: "ice-4",
    category: "Career Pivots",
    question: "Looking back, what was your very first job, and what's one surprising takeaway from it?",
    whyItWorks: "Creates immediate humility and nostalgia, bridging seniority gaps."
  },
  {
    id: "ice-5",
    category: "Passions & Curiosity",
    question: "What's the best advice you received early in your career that you still use today?",
    whyItWorks: "Respectful and empowering question that unlocks valuable wisdom."
  },
  {
    id: "ice-6",
    category: "Light Hearted",
    question: "If you weren't working in your current role today, what alternative universe career would you try?",
    whyItWorks: "Playful hypothetical that sparks laughter and imaginative conversation."
  },
  {
    id: "ice-7",
    category: "Passions & Curiosity",
    question: "What's a book, podcast, or tool you found yourself recommending to everyone lately?",
    whyItWorks: "Provides tangible recommendations and easy follow-up material."
  },
  {
    id: "ice-8",
    category: "Career Pivots",
    question: "What's a challenge you faced last year that ended up teaching you the most?",
    whyItWorks: "Brings depth and vulnerability without feeling intrusive."
  }
];

export const TOPIC_STARTERS: TopicSuggestion[] = [
  {
    id: "starter-hobby-1",
    title: "Niche Passions & Rabbit Holes",
    category: "Hobbies & Passions",
    starter: "What's a hobby or niche topic you've gotten completely obsessed with recently that most people wouldn't guess about you?",
    followupQuestion: "How did you first stumble upon it, and what's the most surprising thing you learned?",
    whyItSparks: "Uncovers genuine personal enthusiasm and quirks that resumes never capture.",
    tags: ["Hobbies", "Personal Passions", "Curiosity"],
    source: "curated"
  },
  {
    id: "starter-hobby-2",
    title: "The Unplugged Perfect Saturday",
    category: "Hobbies & Passions",
    starter: "If you had a completely free Saturday with zero commitments and no screen time allowed, how would you craft your ideal day?",
    followupQuestion: "Is there a favorite quiet coffee shop or outdoor trail that would be part of that day?",
    whyItSparks: "Reveals how someone recharges and values downtime without work pressure.",
    tags: ["Hobbies", "Lifestyle", "Relaxation"],
    source: "curated"
  },
  {
    id: "starter-hobby-3",
    title: "Creative Craft or Skill Wishlist",
    category: "Hobbies & Passions",
    starter: "What’s a creative skill or craft you've always wanted to learn—like ceramics, woodworking, or vintage photography—and what's held you back from trying it?",
    followupQuestion: "If you had a long weekend workshop to master it, would you go solo or bring a friend?",
    whyItSparks: "Explores curiosity and aspirational creative pursuits in a pressure-free way.",
    tags: ["Hobbies", "Creativity", "Learning"],
    source: "curated"
  },
  {
    id: "starter-exp-1",
    title: "Mindset-Shifting Discovery",
    category: "Recent Experiences",
    starter: "What's a surprising discovery, article, or piece of advice you came across recently that totally changed how you approach your week?",
    followupQuestion: "Did you end up sharing it with your team or close friends?",
    whyItSparks: "Shows how the person processes new ideas and stays intellectually engaged.",
    tags: ["Recent Experiences", "Insights", "Growth"],
    source: "curated"
  },
  {
    id: "starter-exp-2",
    title: "Local Gem or Travel Memory",
    category: "Recent Experiences",
    starter: "What was a recent memorable travel experience or a hidden local spot in the city that you keep recommending to everyone?",
    followupQuestion: "What made that specific spot or memory stand out so strongly?",
    whyItSparks: "Generates immediate warmth and tangible recommendations you can both explore.",
    tags: ["Recent Experiences", "Travel", "Food & Coffee"],
    source: "curated"
  },
  {
    id: "starter-exp-3",
    title: "Unsung Small Win",
    category: "Recent Experiences",
    starter: "What’s a recent 'small win' or moment of quiet satisfaction—either at work or in daily life—that put a huge smile on your face this past month?",
    followupQuestion: "How did you celebrate or mark the moment?",
    whyItSparks: "Celebrates positive momentum and brings authentic joy into the conversation.",
    tags: ["Recent Experiences", "Wins", "Positivity"],
    source: "curated"
  },
  {
    id: "starter-hyp-1",
    title: "The Paid 6-Month Sabbatical",
    category: "Lighthearted Hypotheticals",
    starter: "If you were given a 6-month fully paid sabbatical starting tomorrow, with no work obligations, what adventure or project would you dive into first?",
    followupQuestion: "Would you travel, build something with your hands, or just read and rest?",
    whyItSparks: "Removes logistical constraints and highlights core desires and bucket-list dreams.",
    tags: ["Hypotheticals", "Dreams", "Adventure"],
    source: "curated"
  },
  {
    id: "starter-hyp-2",
    title: "Alternate Universe Craft",
    category: "Lighthearted Hypotheticals",
    starter: "In a parallel universe where salary and formal qualifications were no object, what completely unexpected job or artisan craft would you try for a year?",
    followupQuestion: "Do you think any aspect of that role overlaps with what you enjoy doing today?",
    whyItSparks: "Playful and imaginative icebreaker that breaks down professional formality.",
    tags: ["Hypotheticals", "Career Fun", "Imagination"],
    source: "curated"
  },
  {
    id: "starter-hyp-3",
    title: "The Cozy Dinner Table Guestlist",
    category: "Lighthearted Hypotheticals",
    starter: "If you could host a small, cozy dinner party with any 3 people—living or historical—who would sit around your table and what would you serve?",
    followupQuestion: "What’s the main question you'd ask the group once food was served?",
    whyItSparks: "Uncovers intellectual influences, humor, and dinner preferences all at once.",
    tags: ["Hypotheticals", "Dinner Party", "Influences"],
    source: "curated"
  },
  {
    id: "starter-hyp-4",
    title: "Overnight Mastery Superpower",
    category: "Lighthearted Hypotheticals",
    starter: "If you could magically gain expert-level mastery in one non-work skill overnight (like playing jazz piano, speaking 5 languages, or gourmet baking), which would you choose?",
    followupQuestion: "What’s the first thing you'd do with your newfound mastery tomorrow morning?",
    whyItSparks: "Lighthearted, fun hypothetical that gets people dreaming out loud.",
    tags: ["Hypotheticals", "Talents", "Superpowers"],
    source: "curated"
  }
];
