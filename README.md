# Mohammed Salman - Portfolio

A world-class personal portfolio website for an experienced Automation Quality Analyst / Automation Test Engineer, built with React 19, TypeScript, Vite, Tailwind CSS (v4), and Framer Motion.

## Features

- **Modern & Premium Design**: Minimalist layout with glassmorphism effects, smooth gradients, and elegant shadows.
- **Animations**: Extensive use of Framer Motion for scroll reveals, staggered animations, hover effects, and a custom interactive cursor.
- **Dark/Light Mode**: Full theme support with system preference detection and localStorage persistence.
- **Responsive**: Fully optimized for mobile, tablet, and desktop devices.
- **Performance**: High Lighthouse scores with optimized assets, lazy loading where necessary, and clean architecture.
- **SEO Ready**: Comprehensive metadata, Open Graph tags, and semantic HTML structure.

## Tech Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS v4
- Framer Motion
- Lucide React & React Icons
- React Intersection Observer

## Getting Started

### Prerequisites

- Node.js (v18+)
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

### Development

Run the development server:

```bash
npm run dev
```

The app will be available at `http://localhost:5173`.

### Build for Production

```bash
npm run build
```

The compiled assets will be in the `dist` folder.

## Deployment Instructions

### Vercel

1. Push your code to GitHub/GitLab/Bitbucket.
2. Go to [Vercel](https://vercel.com/) and create a new project.
3. Import your repository.
4. Vercel will automatically detect the Vite preset.
5. Click **Deploy**.

*A `vercel.json` file is included for SPA routing configuration.*

### Netlify

1. Push your code to GitHub/GitLab/Bitbucket.
2. Go to [Netlify](https://netlify.com/) and add a new site from your Git provider.
3. Netlify will read the `netlify.toml` file for build commands and publish directories.
4. Click **Deploy Site**.

### GitHub Pages

1. In `vite.config.ts`, add a `base` property with your repository name:
   ```typescript
   export default defineConfig({
     base: '/your-repo-name/',
     // ...
   })
   ```
2. Create a GitHub Action workflow to build and deploy the `dist` folder to the `gh-pages` branch.
3. Enable GitHub Pages in your repository settings, pointing to the `gh-pages` branch.

## Customization

All portfolio data (skills, experience, projects, etc.) is centralized in `src/data/portfolio.ts`. Update this file to modify the content of the website.
