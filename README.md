# ☕ SPARK — Cozy Coffee Chat Helper & AI Networking Companion

> Turn small talk into inspiring dialogue. Generate time-phased conversation roadmaps, curated icebreakers, live meeting agendas, voice dictation scratchpads, and AI-powered follow-up messages in seconds.

---

## 🌟 Overview

**Spark** is an AI-powered networking companion designed to remove awkward silences and elevate 1-on-1 coffee chats, mentorship sessions, and professional networking meetings. Whether you are meeting a new manager, a prospective founder, a mentor, or an industry leader, Spark crafts tailored conversation plans and keeps you organized before, during, and after your chat.

---

## ✨ Key Features

### 🎯 1. Time-Phased Coffee Chat Plan Builder
- **Tailored Agendas:** Select who you are meeting (Founder, Mentor, Hiring Manager, Peer) and meeting duration (20m, 30m, 45m).
- **Phased Structure:** Automatically breaks meetings into realistic phases (0-5m Icebreaker, 5-20m Core Questions, 20-30m Wrap-up & Etiquette).
- **Custom Question Categorization:** Generates curated career advice, company culture, tactical, and vision-oriented questions powered by Gemini AI.

### 💡 2. Topic Spark & Icebreaker Bank
- **Curated Starter Library:** Browse and search through categorized icebreakers across career, work style, hobbies, and philosophy.
- **Tone Filters:** Filter prompts by conversation vibe — Casual, Deep, Energetic, or Warm.
- **One-Tap Copy & Save:** Quickly copy or save prompts to custom coffee plans.

### ⚡ 3. Live Pocket Mode & Zen Focus
- **In-Meeting Companion:** Clean, mobile-optimized live agenda runner during your coffee chat.
- **Integrated Timer:** Switch between a countdown timer or stopwatch with visual progress rings.
- **Interactive Checklist:** Mark questions as asked in real-time.
- **Zen Focus Mode:** Minimalist, distraction-free view displaying only the timer and active question.

### 🎙️ 4. Floating Scratchpad & Voice Dictation
- **Hands-Free Dictation:** Record key takeaways, book recommendations, or contact names using Web Speech recognition.
- **AI Follow-Up Message Drafter:** Transform scratchpad notes into polished, personal thank-you emails or LinkedIn messages with 1 click.

### 🏆 5. Monthly Goal Tracker & Confetti Celebrations
- **Goal Setter:** Set custom monthly networking goals (e.g., 5 coffee chats/month).
- **Visual Progress & Streaks:** Track active monthly chats, remaining targets, and chat streaks.
- **Milestone Rewards:** Triggers visual multi-stage confetti particle bursts and unlocks a "Goal Master" achievement badge when targets are reached.

### ☕ 6. Cozy Atmosphere Builder & Ambient Sounds
- **Mood Themes:** Choose from ambient themes like *Cozy Espresso*, *Rainy Cafe*, *Warm Sunset*, and *Twilight Zen*.
- **Visual Overlays:** Toggle real-time rain and particle canvas overlays for focus and calm.

### ❓ 7. Interactive Feature Walkthrough
- **Guided Onboarding:** Step-by-step interactive walkthrough detailing how to utilize Spark across the 4 stages of networking (Before, During, Hands-Free Notes, and After).

---

## 🛠️ Tech Stack & Architecture

- **Frontend:** React 18, TypeScript, Vite, Tailwind CSS
- **Icons & Visuals:** Lucide React, Canvas Confetti
- **Backend Service:** Express.js (Node.js) custom server
- **AI Integration:** `@google/genai` (Google Gemini 2.5 API) for intelligent coffee plan and follow-up generation
- **Audio & Speech:** Web Audio API (synthesized ambient cafe/rain sounds) & Web Speech API (voice dictation)

---

## 🚀 Getting Started

### Prerequisites
- **Node.js:** v18.x or higher
- **npm:** v9.x or higher
- **Gemini API Key:** Obtain an API key from [Google AI Studio](https://aistudio.google.com/)

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/spark-coffee-chat.git
   cd spark-coffee-chat
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Create a `.env` file in the root directory (or copy `.env.example`):
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

4. **Run Development Server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

5. **Build for Production:**
   ```bash
   npm run build
   npm start
   ```

---

## 📂 Project Structure

```
.
├── server.ts                    # Express server entry point & Gemini API proxies
├── src/
│   ├── components/              # UI components
│   │   ├── Navbar.tsx           # Responsive header with mobile dropdown & guide trigger
│   │   ├── PlanGeneratorForm.tsx# 1-Click plan generation form
│   │   ├── PocketModeView.tsx   # Live meeting runner & Zen focus mode
│   │   ├── TopicSparkBank.tsx   # Icebreaker & topic starter library
│   │   ├── NetworkingGoalTracker.tsx # Monthly goal tracker with confetti burst
│   │   ├── FloatingScratchpad.tsx   # Voice dictation & follow-up drafter
│   │   ├── AtmosphereBuilder.tsx    # Ambient themes & Web Audio sound generators
│   │   └── OnboardingGuideModal.tsx # Interactive 4-step feature walkthrough
│   ├── data/                    # Preset scenarios and icebreaker seed data
│   ├── server/                  # API client handlers
│   ├── types.ts                 # Shared TypeScript interfaces
│   ├── App.tsx                  # Primary application container & tab state
│   └── main.tsx                 # Application entry point
├── package.json
└── README.md
```

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).
