# Poorvadi Website

A modern, premium company website built with React, TypeScript, Tailwind CSS v4, and Framer Motion.

## Features

- **Modern UI/UX Design**
  - Glassmorphism effects
  - Soft gradients and neumorphism
  - Smooth micro-animations
  - Scroll-based animations
  - Big typography
  - Minimalistic layouts

- **Fully Responsive**
  - Mobile-first design
  - Optimized for all screen sizes

- **SEO Optimized**
  - Dynamic meta tags
  - Open Graph support
  - Twitter Card support
  - Canonical URLs

- **Performance**
  - Fast loading times
  - Lightweight bundle
  - Optimized animations

- **AI Chatbot** ✨
  - Interactive "Ask Poorvadi AI" assistant
  - Intelligent responses about services, products, and capabilities
  - Floating chat button with glassmorphic design
  - Typing animations and smooth interactions
  - Quick question suggestions

## Tech Stack

- **Framework**: React 19 + Vite
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4.1
- **Animations**: Framer Motion
- **Routing**: React Router DOM
- **Icons**: React Icons

## Pages

1. **Home** - Hero section, services overview, products showcase
2. **About Us** - Company story, mission, values, timeline
3. **Services** - Detailed service offerings
4. **Products** - Product showcase (Poorvadi LMS, AI Assistant, Analytics Suite)
5. **Careers** - Job listings and company culture
6. **Contact** - Contact form with information
7. **Blog** - Blog posts layout

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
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

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build

Build for production:

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
web/
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── Layout.tsx
│   │   └── ui/
│   │       ├── Button.tsx
│   │       ├── Card.tsx
│   │       ├── GlassContainer.tsx
│   │       ├── SectionHeading.tsx
│   │       ├── ScrollToTop.tsx
│   │       ├── SEO.tsx
│   │       └── AIChatbot.tsx
│   ├── pages/
│   │   ├── Home.tsx
│   │   ├── About.tsx
│   │   ├── Services.tsx
│   │   ├── Products.tsx
│   │   ├── Careers.tsx
│   │   ├── Contact.tsx
│   │   └── Blog.tsx
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── public/
├── package.json
└── README.md
```

## Customization

### Colors

The color scheme uses purple, pink, and blue gradients. You can customize these in `src/index.css`:

- Primary gradient: `from-purple-600 to-pink-600`
- Secondary gradient: `from-blue-600 to-cyan-600`
- Background: `#0a0118`

### Fonts

The project uses Inter and Poppins fonts from Google Fonts. Change the import in `src/index.css` to use different fonts.

### Components

All reusable components are in `src/components/ui/`:
- `Button` - Multiple variants (primary, secondary, outline, glass)
- `Card` - Glassmorphic cards
- `GlassContainer` - Reusable glass containers
- `SectionHeading` - Consistent section headings
- `ScrollToTop` - Floating scroll-to-top button
- `SEO` - Dynamic meta tags
- `AIChatbot` - Interactive AI assistant (see [AI_CHATBOT_GUIDE.md](AI_CHATBOT_GUIDE.md))

## Features to Implement

- [ ] Blog post detail pages
- [ ] Search functionality for blog
- [ ] Newsletter subscription backend
- [ ] Contact form backend integration
- [ ] Dark/Light mode toggle
- [ ] Multi-language support
- [ ] Analytics integration

## Performance Optimization

- Code splitting with React.lazy
- Image optimization
- Minified CSS and JavaScript
- Lazy loading for images
- Framer Motion optimizations

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

Copyright © 2025 Poorvadi. All rights reserved.

## Contact

For questions or support, please contact: contact@poorvadi.com
