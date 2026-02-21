# For My Akka 🤍

A production-grade cinematic emotional farewell website built with Next.js 14, React 18, TypeScript, Tailwind CSS, Framer Motion, and Three.js.

## Features

✨ **Password-Protected Gateway** - Elegant glassmorphism entrance with soft particle animations

🌌 **Animated Galaxy Background** - Real-time Three.js galaxy shader with floating stars and depth-based parallax

🎬 **Cinematic Hero Section** - Smooth fade-in animations with elegant typography

💌 **Interactive 3D Envelope** - CSS 3D transforms with Framer Motion choreography

📝 **Typewriter Letter** - Professional typewriter animation with blinking cursor and the full heartfelt message

🎨 **Interactive Glass Cards** - Four premium cards (Guidance, Discipline, Care, Inspiration) with hover and click animations

📅 **Memory Timeline** - Vertical animated timeline with scroll-based reveal animations

✨ **Final Promise Section** - Glowing closing statement with particle drift and pulsing glow effects

🎯 **Micro-interactions** - Smooth scroll behavior, custom cursor, page transitions, and hover feedback

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **UI Library:** React 18
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Animations:** Framer Motion
- **3D Graphics:** Three.js
- **Icons:** Lucide React
- **Typography:** Playfair Display & Inter

## Design Language

- **Theme:** Dark cinematic with minimal luxury aesthetic
- **Color Palette:**
  - Midnight Blue: `#0f172a`
  - Deep Purple: `#1e1b4b`
  - Soft Rose: `#fce7f3`
  - Gold Accent: `#fbbf24`
- **Glassmorphism:** Frosted glass effects with backdrop blur
- **Tone:** Respectful, emotionally mature, dignified

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/farewell-website.git
cd farewell-website

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

**Password:** `Harshuu`

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
farewell-website/
├── src/
│   ├── app/
│   │   ├── layout.tsx              # Root layout with metadata
│   │   ├── page.tsx                # Main page with all sections
│   │   └── globals.css             # Global styles & animations
│   └── components/
│       ├── PasswordGate.tsx        # Password protection component
│       ├── GalaxyBackground.tsx    # Three.js galaxy renderer
│       ├── HeroSection.tsx         # Hero title section
│       ├── Envelope3D.tsx          # 3D envelope interaction
│       ├── TypewriterLetter.tsx    # Typewriter letter animation
│       ├── SpecialCards.tsx        # Interactive glass cards
│       ├── MemoryTimeline.tsx      # Memory timeline section
│       └── FinalPromise.tsx        # Final promise section
├── public/                         # Static assets
├── package.json
├── next.config.js
├── tailwind.config.ts
├── postcss.config.js
├── tsconfig.json
└── README.md
```

## Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project" and select your repository
4. Vercel will auto-detect Next.js and configure it
5. Click "Deploy"

Your site will be live at `your-project.vercel.app`

### Custom Domain

To use a custom domain:
1. Go to Vercel Dashboard → Settings → Domains
2. Add your domain
3. Update DNS records as instructed

## Performance Optimizations

- ✅ Lazy-loaded Three.js for optimal initial load
- ✅ Dynamic imports for heavy components
- ✅ Image optimization with Next.js Image component
- ✅ CSS-in-JS with Tailwind for minimal bundle
- ✅ Production-ready build with SWC minification
- ✅ Optimized for Vercel Edge Network

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari 14+, Chrome Mobile)

## License

This project is personal and created with respect and care.

## Credits

Built with ❤️ using modern web technologies.

---

**Made with 🤍 and respect**
