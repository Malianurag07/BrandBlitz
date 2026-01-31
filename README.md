# ⚡ BrandBlitz AI

**Automated Creative Workflow Generator**

BrandBlitz is a full-stack Next.js application that automates the creation of marketing assets. By simply entering a product name and a desired "vibe," the application instantly generates a punchy social media caption and a matching professional product image.

## 🚀 Features

-   **Instant Marketing Copy:** Generates viral-ready Instagram captions using **Google Gemini 1.5**.
-   **Visual Asset Generation:** Fetches high-quality, mood-matched product photography using a **Semantic Keyword Engine**.
-   **Resilient Architecture:** Implements a **Circuit Breaker** pattern. If the LLM API fails or times out, the system gracefully falls back to a template engine, ensuring the user *always* gets a result (100% Demo Uptime).
-   **Responsive UI:** Mobile-first design built with **Tailwind CSS**.

## 🛠️ Tech Stack

-   **Framework:** [Next.js 14](https://nextjs.org/) (App Router)
-   **Styling:** [Tailwind CSS](https://tailwindcss.com/)
-   **AI Logic:** [Google Gemini API](https://ai.google.dev/) (Text Generation)
-   **Visual Engine:** Semantic Image Search (LoremFlickr)
-   **Deployment:** [Vercel](https://vercel.com/)

## ⚙️ Getting Started

Follow these steps to run the project locally.

### 1. Clone the repository
```bash
git clone [https://github.com/Malianurag07/BrandBlitz]
cd brandblitz