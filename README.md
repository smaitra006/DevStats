# 🏆 DevStats Elite (v4.0 Professional)

**DevStats Elite** is a premium, high-density developer analytics engine designed for top-tier engineers. It provides a unified command center to visualize and compare cross-platform coding identities, aggregating real-time metrics from **GitHub, LeetCode, Codeforces, and CodeChef**.

---

## 🚀 Engineered for Depth (Current Features)

This project is built to demonstrate mastery over complex data-fetching, state synchronization, and professional UI/UX standards.

- **Dual-Engine Architecture:** Toggle between **Solo Deep-Dive** (Bento Grid layout for maximum detail) and **VS Battle** (Head-to-head competitive logic).
- **Intelligent Platform Mapping:** Supports unique handle assignment for every platform, solving the "non-unified username" problem across developer ecosystems.
- **Adaptive Glassmorphism UI:** Built with **Tailwind v4** and **Framer Motion**, featuring dynamic glowing states that change intensity based on a user’s competitive rank.
- **Fault-Tolerant API Engine:** Utilizes `Promise.allSettled` and custom JSON sanitization to ensure UI stability even if third-party community proxies are unstable.
- **Brand-Accurate Data Viz:** High-density metrics including LeetCode difficulty distribution (Easy/Med/Hard), Codeforces Elo ratings, and GitHub repository analytics.

---

## 🛠️ The Tech Stack

| Layer                | Technology                                         |
| :------------------- | :------------------------------------------------- |
| **Frontend**         | React 19 + Vite (High-Speed HMR)                   |
| **Styling**          | Tailwind CSS v4 + Framer Motion                    |
| **Icons**            | Lucide-React + SimpleIcons (Official Brand Assets) |
| **API Architecture** | Axios + AllOrigins (Reverse Proxy Layer)           |

---

## 🔮 Future Roadmap: Scaling to Production

Planned milestones to transition this from a frontend project to a full-scale SaaS platform:

### 1. Secure Profile Authentication & Identity Verification

- **OAuth Integration:** Implementation of **GitHub OAuth** to verify account ownership.
- **Proof-of-Handle Logic:** A verification system requiring users to add a unique code to their platform bios (LeetCode/CF) before saving profiles to the database.
- **Persistent Ecosystems:** Integration with **Supabase/PostgreSQL** to allow authenticated users to save their handle configurations and generate a permanent public URL (e.g., `devstats.io/your-handle`).

### 2. The "Elite Score" Algorithm

- **Weighted Aggregation:** Development of a proprietary algorithm that calculates a unified "Developer Score" by weighing GitHub activity, LeetCode problem difficulty, and Codeforces ratings.
- **Global Leaderboard:** A real-time ranking system for all authenticated users on the platform.

### 3. Automated Insight Engine (AI)

- **Gap Analysis:** Using **Gemini/OpenAI API** to analyze problem-solving history and suggest DS/Algo topics for improvement (e.g., identifying a weakness in Graph Theory or DP).
- **Resume-Sync:** Automatic generation of LaTeX-based technical resumes derived from verified platform data.

### 4. System Reliability & Performance

- **Server-Side Caching:** Implementing a Redis-based caching layer on the backend to reduce external API overhead and improve load times for popular profiles.
- **Real-time Webhooks:** Listening for GitHub events to update metrics instantly without manual refreshes.

---

## ⚙️ Installation

```bash
# Clone the repository
git clone [https://github.com/yourusername/devstats-elite.git](https://github.com/yourusername/devstats-elite.git)

# Install dependencies
npm install

# Start the development server
npm run dev
```
