# TrumolDX Website

Enterprise-Grade Diagnostic Infrastructure website built with Next.js, React, and Tailwind CSS.

## Features

- **5 Pages**: Home, Capabilities, How It Works, About Us, Partner With Us
- **Animations**: 
  - Typing effect (Palantir-style)
  - Moving X logo animation (TrumolD^X)
  - Cell stain animation (Danaher-style)
- **Modern Design**: Enterprise healthcare aesthetic inspired by LabCorp
- **Responsive**: Fully responsive design for all devices
- **Framer Motion**: Smooth animations and transitions

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Deploy to Vercel (share with clients)

Get a live link in a few minutes:

### Option A: Deploy with Vercel CLI (fastest)

1. Install Vercel CLI (one time): `npm i -g vercel`
2. From the project root, run: `vercel`
3. Log in or sign up when prompted, then follow the prompts (defaults are fine).
4. You’ll get a URL like `https://trumoldx-website-xxx.vercel.app` — share that with your client.

To deploy updates later, run `vercel` again (or `vercel --prod` for production).

### Option B: Deploy from GitHub

1. Push this repo to GitHub (if you haven’t already).
2. Go to [vercel.com](https://vercel.com) → **Add New** → **Project**.
3. Import your GitHub repo. Vercel will detect Next.js automatically.
4. Click **Deploy**. When it finishes, use the generated URL (e.g. `https://your-project.vercel.app`).

Every push to your main branch will trigger a new deployment, so your client always sees the latest version.

## Project Structure

```
Trumold/
├── app/                    # Next.js app directory
│   ├── page.tsx           # Home page
│   ├── capabilities/      # Capabilities page
│   ├── how-it-works/      # How It Works page
│   ├── about/             # About Us page
│   ├── partner/           # Partner With Us page
│   ├── layout.tsx         # Root layout
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── Navigation.tsx     # Navigation bar
│   ├── Footer.tsx         # Footer component
│   ├── MovingXLogo.tsx   # Animated X logo
│   ├── TypingEffect.tsx   # Typing animation
│   └── CellStainAnimation.tsx # Cell animation
└── public/               # Static assets
```

## Design References

- **Palantir**: Typing animation effect
- **Danaher**: Cell stain/microscopic animation
- **NomadX Holdings**: Moving X animation
- **LabCorp**: Enterprise healthcare aesthetic
- **Zyon Helmets**: Modern, clean design

## Technologies Used

- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Framer Motion

## Notes

- The website is ready for Webflow/Figma export
- All content follows the PRD document specifications
- Enterprise-focused design and messaging
- CLIA-certified and HIPAA-compliant messaging included
