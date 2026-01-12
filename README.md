# Alkar Al-Khayr Website

Premium humanitarian profile website for Mahmud Afif Alkar with bilingual support (English/Arabic) and AI chatbot.

**Website Name:** الكر الخير (Alkar Al-Khayr)
**Tagline:** Where Amanah Becomes Impact

## Features

- ✅ **Bilingual Support** - English and Arabic with RTL layout
- ✅ **Responsive Design** - Works on desktop, tablet, and mobile
- ✅ **AI Chatbot** - Groq-powered assistant (Llama 3.1 8B) with content restrictions
- ✅ **Modern UI** - Built with Next.js 14 and Tailwind CSS
- ✅ **SEO Optimized** - Meta tags and Open Graph support
- ✅ **Foundation Ready** - Structured for future charitable foundation

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **AI:** Groq API (Llama 3.1 8B Instant)
- **Icons:** Lucide React
- **Deployment:** Vercel

## Getting Started

### Prerequisites

- Node.js 18+ installed
- Groq API key (get free at [console.groq.com](https://console.groq.com))

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   ```bash
   # Copy the example file
   cp .env.example .env.local

   # Edit .env.local and add your Groq API key
   GROQ_API_KEY=your_actual_groq_api_key_here
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
alkaralkhayr/
├── app/                    # Next.js app directory
│   ├── api/chat/          # AI chatbot API endpoint
│   ├── about/             # About page
│   ├── projects/          # Projects pages
│   ├── vision/            # Vision page
│   ├── partners/          # Partners page
│   ├── gallery/           # Gallery page
│   ├── contact/           # Contact page
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Homepage
├── components/
│   ├── ui/                # Base UI components
│   ├── layout/            # Header, Footer, Language Toggle
│   ├── sections/          # Page sections
│   └── chat/              # AI chatbot components
├── hooks/
│   └── useLanguage.tsx    # Language context & translations
├── lib/
│   ├── content.ts         # Website content & project data
│   ├── groq.ts            # Groq API client
│   └── utils.ts           # Utility functions
└── content/
    ├── en.json            # English translations
    └── ar.json            # Arabic translations
```

## Adding Photos

Replace the placeholder images in:

1. **Hero Section:** `public/images/mahmud/hero.jpg`
2. **About Page:** `public/images/mahmud/about.jpg`
3. **Projects:** `public/images/projects/[project-name].jpg`
4. **Gallery:** `public/images/gallery/[category]/[photo].jpg`

Recommended sizes:
- Hero: 800x1000px (portrait)
- Projects: 1200x800px (landscape)
- Gallery: 800x800px (square)

## Deployment to Vercel

1. **Push your code to GitHub**

2. **Connect to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Import your repository
   - Add environment variable: `GROQ_API_KEY`

3. **Deploy:**
   - Vercel will automatically deploy your site
   - Get your custom domain: `alkaralkhayr.vercel.app`

4. **Custom Domain (Optional):**
   - Purchase `alkaralkhayr.org`
   - Add in Vercel settings

## AI Chatbot

The AI chatbot is powered by Groq's Llama 3.1 8B model with strict content restrictions:

**What it can answer:**
- Questions about Mahmud Afif Alkar's background
- Information about projects and accomplishments
- Alkar Al-Khayr's mission and vision
- How to contact or support the foundation

**Languages:** English and Arabic (auto-detected)

**How it works:**
- System prompt restricts responses to approved content only
- Politely redirects off-topic questions
- Professional and donor-friendly tone

## Content Management

All website content is managed in `lib/content.ts` and translation files:

- **Projects:** Add/edit in `lib/content.ts`
- **Translations:** Update `content/en.json` and `content/ar.json`
- **Stats:** Modify in `lib/content.ts`

## Next Steps

1. ✅ Add your Groq API key to `.env.local`
2. ✅ Replace placeholder photos with real images
3. ✅ Test the website in both languages
4. ✅ Test the AI chatbot
5. ✅ Deploy to Vercel

## Support

For questions or support:
- **Email:** mahmud.afif32@gmail.com
- **Phone:** +63 27 612 9390

---

**Built with ❤️ for Alkar Al-Khayr**
© 2024 Alkar Al-Khayr. All rights reserved.
