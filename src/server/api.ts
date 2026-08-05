import { GoogleGenAI, Type } from "@google/genai";

export interface CoffeePlanRequest {
  personRole: string;
  goal: string;
  duration: number; // in minutes
  vibe: string;
  topics?: string;
  companyOrIndustry?: string;
}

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
  phaseIndex: number; // 0, 1, 2, or 3
}

export interface CoffeePlanResponse {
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

export async function generateCoffeePlan(reqData: CoffeePlanRequest): Promise<CoffeePlanResponse> {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    // Return high quality structured fallback plan
    return getFallbackPlan(reqData);
  }

  try {
    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });

    const prompt = `Generate a cozy, thoughtful, and highly effective coffee chat conversation plan for a meeting with the following context:
- Target Person / Role: ${reqData.personRole || "Mentor / Industry Professional"}
- Main Goal: ${reqData.goal || "Learn about their career path and get advice"}
- Total Duration: ${reqData.duration || 30} minutes
- Desired Vibe/Atmosphere: ${reqData.vibe || "Warm & Casual"}
${reqData.companyOrIndustry ? `- Company/Industry: ${reqData.companyOrIndustry}` : ""}
${reqData.topics ? `- Specific topics/interests to touch on: ${reqData.topics}` : ""}

Provide a rich, structured plan that will make the conversation feel natural, warm, and deeply rewarding for both people.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        systemInstruction: `You are "Spark", an expert networking coach and coffee chat strategist. Your goal is to eliminate awkward silence and craft cozy, memorable, and mutually inspiring coffee chat agendas. Always generate genuine, curious, non-transactional questions.`,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            chatTitle: { type: Type.STRING, description: "A catchy, warm title for this coffee chat plan" },
            cozySummary: { type: Type.STRING, description: "A 2-sentence warm summary setting the mindset for this chat" },
            suggestedIcebreaker: {
              type: Type.OBJECT,
              properties: {
                coffeePrompt: { type: Type.STRING, description: "A light coffee or beverage related icebreaker" },
                conversationOpener: { type: Type.STRING, description: "A natural transition opener from greeting to topics" }
              },
              required: ["coffeePrompt", "conversationOpener"]
            },
            agendaPhases: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  durationMinutes: { type: Type.NUMBER },
                  description: { type: Type.STRING },
                  keyGoal: { type: Type.STRING }
                },
                required: ["title", "durationMinutes", "description", "keyGoal"]
              }
            },
            questions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  question: { type: Type.STRING },
                  category: { type: Type.STRING },
                  whyItWorks: { type: Type.STRING },
                  phaseIndex: { type: Type.NUMBER }
                },
                required: ["id", "question", "category", "whyItWorks", "phaseIndex"]
              }
            },
            cozyTips: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            dosAndDonts: {
              type: Type.OBJECT,
              properties: {
                dos: { type: Type.ARRAY, items: { type: Type.STRING } },
                donts: { type: Type.ARRAY, items: { type: Type.STRING } }
              },
              required: ["dos", "donts"]
            },
            recommendedFollowupIdea: { type: Type.STRING, description: "A thoughtful, organic way to promise a follow up" }
          },
          required: [
            "chatTitle",
            "cozySummary",
            "suggestedIcebreaker",
            "agendaPhases",
            "questions",
            "cozyTips",
            "dosAndDonts",
            "recommendedFollowupIdea"
          ]
        }
      }
    });

    const jsonText = response.text;
    if (jsonText) {
      return JSON.parse(jsonText) as CoffeePlanResponse;
    }
  } catch (error) {
    console.error("Gemini plan generation error:", error);
  }

  return getFallbackPlan(reqData);
}

export async function generateFollowupNote(notes: string, personRole: string, tone: string): Promise<{ email: string; linkedin: string }> {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    return {
      email: `Hi there,\n\nThank you so much for taking the time to grab coffee today! I really enjoyed our conversation, especially your insights on ${notes || "your career journey"}.\n\nI took your advice to heart and will definitely keep you updated on my next steps.\n\nWarm regards,\n[Your Name]`,
      linkedin: `Thanks for the great coffee chat today! Loved learning about ${notes || "your journey"}. Let's stay in touch!`
    };
  }

  try {
    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });

    const prompt = `Write two warm, post-coffee chat follow-up messages (1 email format, 1 concise LinkedIn message format) based on these notes:
Person Role: ${personRole}
Chat Highlights/Notes: ${notes}
Desired Tone: ${tone}

Return JSON with keys "email" and "linkedin".`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            email: { type: Type.STRING },
            linkedin: { type: Type.STRING }
          },
          required: ["email", "linkedin"]
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text);
    }
  } catch (err) {
    console.error("Gemini follow-up error:", err);
  }

  return {
    email: `Hi,\n\nThank you so much for taking time for a coffee chat today! I loved hearing about ${notes || "your experiences"}.\n\nBest,\n[Your Name]`,
    linkedin: `Thanks for chatting over coffee today! Loved your insights on ${notes || "your team's work"}. Let's keep in touch!`
  };
}

function getFallbackPlan(reqData: CoffeePlanRequest): CoffeePlanResponse {
  const duration = reqData.duration || 30;
  const p1 = Math.max(3, Math.round(duration * 0.15));
  const p2 = Math.round(duration * 0.5);
  const p3 = Math.round(duration * 0.25);
  const p4 = duration - (p1 + p2 + p3);

  const role = reqData.personRole || "Mentor / Professional";
  const goal = reqData.goal || "Career growth & advice";

  return {
    chatTitle: `Cozy ${duration}-Min Spark Chat with ${role}`,
    cozySummary: `A balanced, warm roadmap to guide your coffee chat with ${role}. Focus on curiosity over transactional networking.`,
    suggestedIcebreaker: {
      coffeePrompt: "What's your go-to coffee or tea order when you need a mid-day energy boost?",
      conversationOpener: `I really appreciate you taking time to meet today! I've been super interested in your work around ${reqData.topics || goal}.`
    },
    agendaPhases: [
      {
        title: "Phase 1: Warm-Up & Cozy Connection",
        durationMinutes: p1,
        description: "Order drinks, settle in comfortably, and share a light personal detail to build immediate rapport.",
        keyGoal: "Break the ice naturally without rushing straight into business."
      },
      {
        title: "Phase 2: Story & Deep Curiosity",
        durationMinutes: p2,
        description: "Explore their journey, pivot points, and current challenges with active listening.",
        keyGoal: "Uncover the authentic 'why' behind their success and daily craft."
      },
      {
        title: "Phase 3: Tactical Advice & Reflection",
        durationMinutes: p3,
        description: "Ask specific advice tied to your goal: " + goal + ".",
        keyGoal: "Gain 1-2 practical, high-impact insights you can implement."
      },
      {
        title: "Phase 4: Warm Wrap-Up & Organic Next Steps",
        durationMinutes: p4,
        description: "Respect their time, summarize your key takeaway, and set up a natural follow-up reason.",
        keyGoal: "End on an inspiring note exactly on time."
      }
    ],
    questions: [
      {
        id: "q1",
        question: `Looking back at your journey as a ${role}, what was a unexpected turn that ended up being a blessing in disguise?`,
        category: "Career Story",
        whyItWorks: "Invites storytelling rather than a list of resume dates.",
        phaseIndex: 1
      },
      {
        id: "q2",
        question: "What's a belief or assumption about your field that you used to hold, but now view completely differently?",
        category: "Deep Insight",
        whyItWorks: "Demonstrates high intellectual curiosity and sparks reflective dialogue.",
        phaseIndex: 1
      },
      {
        id: "q3",
        question: `If someone was aiming to transition or excel in ${reqData.topics || "this domain"}, what's the one skill people underestimate most?`,
        category: "Future & Advice",
        whyItWorks: "Yields concrete, actionable advice you can put to use.",
        phaseIndex: 2
      },
      {
        id: "q4",
        question: "What project or problem is currently getting you most excited to wake up and work on right now?",
        category: "Icebreaker",
        whyItWorks: "Energizes the speaker by talking about what genuinely inspires them.",
        phaseIndex: 1
      },
      {
        id: "q5",
        question: "What's the best book, podcast, or resource that shaped your perspective over the last year?",
        category: "Creative Curveball",
        whyItWorks: "Gives you an immediate topic to read or listen to and report back on in your follow-up!",
        phaseIndex: 2
      },
      {
        id: "q6",
        question: "Is there anyone in your network or a community you love that you think I should connect with or learn from?",
        category: "Future & Advice",
        whyItWorks: "Respectfully opens doors to broader connections if the vibe is right.",
        phaseIndex: 3
      }
    ],
    cozyTips: [
      "Bring a small notebook or tablet to jot down key takeaways—it shows genuine respect for their advice.",
      "Always offer to grab their beverage or pay for their coffee as a polite gesture.",
      "Keep an eye on the clock 5 minutes before the end so you can proactively initiate the wrap-up."
    ],
    dosAndDonts: {
      dos: [
        "Do send a thank you note within 24 hours mentioning 1 specific takeaway.",
        "Do listen 70% of the time and speak 30%.",
        "Do frame your questions around their lessons learned."
      ],
      donts: [
        "Don't pitch your resume or ask for a job directly in the first 15 minutes.",
        "Don't let the meeting run past the agreed time without asking if they need to drop.",
        "Don't treat it like an interview—make it a two-way warm conversation."
      ]
    },
    recommendedFollowupIdea: "Mention the specific resource or book they recommended and share when you plan to check it out."
  };
}

export interface DynamicTopicRequest {
  interests?: string;
  chatContext?: string;
}

export async function generateDynamicTopics(reqData: DynamicTopicRequest): Promise<any[]> {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    return getFallbackTopics(reqData);
  }

  try {
    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });

    const prompt = `Generate 5 custom, highly engaging conversation topic suggestions tailored for a coffee chat.
User-Provided Interests/Hobbies: ${reqData.interests || "Specialty coffee, technology, creative hobbies, travel, books"}
Current Chat Context: ${reqData.chatContext || "Casual coffee chat with a peer or mentor"}

Ensure the topics feel organic, cozy, and non-transactional. Cover categories including 'Hobbies & Passions', 'Recent Experiences', 'Lighthearted Hypotheticals', and 'Career & Curiosity'.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are Spark, an expert networking host. Generate fresh, inspiring coffee chat conversation topics and starters that break the ice and build genuine human rapport.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              title: { type: Type.STRING },
              category: { type: Type.STRING },
              starter: { type: Type.STRING },
              followupQuestion: { type: Type.STRING },
              whyItSparks: { type: Type.STRING },
              tags: { type: Type.ARRAY, items: { type: Type.STRING } }
            },
            required: ["title", "category", "starter", "followupQuestion", "whyItSparks", "tags"]
          }
        }
      }
    });

    if (response.text) {
      const parsed = JSON.parse(response.text);
      return parsed.map((item: any, idx: number) => ({
        ...item,
        id: item.id || `gen-topic-${Date.now()}-${idx}`,
        source: "generated"
      }));
    }
  } catch (err) {
    console.error("Gemini topic generation error:", err);
  }

  return getFallbackTopics(reqData);
}

function getFallbackTopics(reqData: DynamicTopicRequest): any[] {
  const interests = reqData.interests ? reqData.interests.toLowerCase() : "";
  const context = reqData.chatContext ? reqData.chatContext.toLowerCase() : "";

  return [
    {
      id: `fallback-1-${Date.now()}`,
      title: `Exploring ${interests ? interests.split(',')[0] : 'Deep Dive Passions'}`,
      category: "Hobbies & Passions",
      starter: `I noticed you're interested in ${interests || 'creative projects'}. What's the most exciting angle or rabbit hole you've been exploring in that area lately?`,
      followupQuestion: "What first sparked your interest in it, and how do you find time to dive in?",
      whyItSparks: "Connects directly to user interests and opens space for contagious enthusiasm.",
      tags: ["Hobbies", "Personal Passions", "Curiosity"],
      source: "generated"
    },
    {
      id: `fallback-2-${Date.now()}`,
      title: "Contextual Lessons & Craft",
      category: "Career & Curiosity",
      starter: `In the context of ${context || 'your current role'}, what's a recent experiment or shift in your workflow that turned out unexpectedly well?`,
      followupQuestion: "Was it hard to get buy-in, or did it feel like an easy win?",
      whyItSparks: "Focuses on growth and real-world experiments rather than formal titles.",
      tags: ["Craft", "Contextual Insights", "Workflows"],
      source: "generated"
    },
    {
      id: `fallback-3-${Date.now()}`,
      title: "The Ultimate Unwind Ritual",
      category: "Hobbies & Passions",
      starter: "When you want to completely step away from work screens and recharge, what's your favorite offline ritual or activity?",
      followupQuestion: "How long have you been doing that, and does it help reset your focus?",
      whyItSparks: "Normalizes resting and sharing genuine personal lifestyle choices.",
      tags: ["Hobbies", "Wellness", "Rituals"],
      source: "generated"
    },
    {
      id: `fallback-4-${Date.now()}`,
      title: "Dream Collaboration or Passion Project",
      category: "Lighthearted Hypotheticals",
      starter: "If you had infinite time and a small budget to build any passion project or organize a community event, what would it be?",
      followupQuestion: "Who would be the first person you'd invite to collaborate with you?",
      whyItSparks: "Encourages creative thinking and unlocks aspirational ideas.",
      tags: ["Hypotheticals", "Projects", "Community"],
      source: "generated"
    },
    {
      id: `fallback-5-${Date.now()}`,
      title: "Memorable Recent Discovery",
      category: "Recent Experiences",
      starter: "What's a book, podcast, film, or tool you encountered over the past few weeks that you immediately wanted to tell a friend about?",
      followupQuestion: "What was the single takeaway that stuck with you most?",
      whyItSparks: "Yields great recommendations and natural follow-up material for after coffee.",
      tags: ["Recent Experiences", "Media", "Recommendations"],
      source: "generated"
    }
  ];
}
