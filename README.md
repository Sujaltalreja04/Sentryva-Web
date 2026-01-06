# Sentryx - AI-Powered Infrastructure Condition Monitoring

A comprehensive, multi-page startup website for Sentryx, an AI-powered infrastructure monitoring platform that uses deep learning to detect defects, predict failures, and prevent disasters.

## 🚀 Features

### Multi-Page Architecture
- **Home** - Landing page with hero, features, stats, and testimonials
- **About** - Company story, mission, values, team, and timeline
- **Solutions** - 6 industry-specific monitoring solutions
- **Pricing** - Three pricing tiers with add-ons and FAQ
- **Contact** - Contact form with office locations

### Key Technologies
- **React 18** - Modern React with hooks
- **TypeScript** - Type-safe development
- **Vite** - Lightning-fast build tool
- **React Router** - Client-side routing
- **TailwindCSS** - Utility-first styling
- **Lucide React** - Beautiful icons
- **Supabase** - Backend integration ready

### Design Features
- ✨ Modern, professional UI/UX
- 📱 Fully responsive (mobile, tablet, desktop)
- 🎨 Consistent cyan & green gradient theme
- 🔄 Smooth page transitions
- 💫 Hover effects and micro-interactions
- 🎯 SEO optimized with meta tags
- ♿ Accessible navigation

## 📁 Project Structure

```
src/
├── components/
│   ├── Header.tsx          # Navigation with active states
│   ├── Footer.tsx          # Comprehensive footer with links
│   ├── Hero.tsx            # Hero section
│   ├── Features.tsx        # 4 key features
│   ├── BigPicture.tsx      # Overview section
│   ├── Comparison.tsx      # Comparison section
│   ├── Stats.tsx           # Statistics display
│   ├── CTASection.tsx      # Call-to-action component
│   └── Testimonials.tsx    # Client testimonials
├── pages/
│   ├── Home.tsx            # Landing page
│   ├── About.tsx           # About page
│   ├── Solutions.tsx       # Solutions page
│   ├── Pricing.tsx         # Pricing page
│   └── Contact.tsx         # Contact page
├── App.tsx                 # Router configuration
├── main.tsx                # Entry point
└── index.css               # Global styles
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js 16+ and npm

### Install Dependencies
```bash
npm install
```

### Development Server
```bash
npm run dev
```
Visit `http://localhost:5173`

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## 🎨 Customization

### Colors
The theme uses cyan and green gradients. Modify in `tailwind.config.js`:
```js
colors: {
  primary: '#06b6d4',  // Cyan
  secondary: '#16a34a', // Green
}
```

### Content
- Update company info in respective page files
- Replace placeholder images with your own
- Modify contact information in `Contact.tsx`
- Update social media links in `Footer.tsx`

### SEO
Update meta tags in `index.html`:
- Title
- Description
- Keywords
- Open Graph images
- Twitter card images

## 📄 Pages Overview

### Home (`/`)
- Hero section with 78% efficiency stat
- 4 key features with icons
- Big picture overview
- Statistics and metrics
- Client testimonials
- CTA section

### About (`/about`)
- Company mission and values
- Founding story
- Timeline of milestones
- Leadership team profiles

### Solutions (`/solutions`)
- 6 infrastructure monitoring solutions:
  - Road & Highway Monitoring
  - Bridge Structural Health
  - Building Infrastructure
  - Railway & Transit
  - Airport Infrastructure
  - Dam & Water Infrastructure

### Pricing (`/pricing`)
- Starter Plan ($2,499/month)
- Professional Plan ($7,999/month)
- Enterprise Plan (Custom)
- Optional add-ons
- FAQ section

### Contact (`/contact`)
- Contact form with validation
- Office locations (SF, NY, London)
- Email and phone information
- Map placeholder

## 🔧 Environment Variables

Create a `.env` file for Supabase integration:
```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_key
```

## 📱 Responsive Design

- **Mobile**: < 768px - Hamburger menu, stacked layout
- **Tablet**: 768px - 1024px - 2-column grids
- **Desktop**: > 1024px - Full multi-column layouts

## 🚀 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Upload dist/ folder to Netlify
```

### Other Platforms
Build the project and deploy the `dist/` folder to any static hosting service.

## 🎯 Performance

- Lazy loading for images
- Code splitting with React Router
- Optimized bundle size
- Fast page transitions
- Minimal dependencies

## 📊 Analytics Integration

Add your analytics code to `index.html`:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📝 License

Copyright © 2024 Sentryx AI. All rights reserved.

## 🆘 Support

For support, email contact@sentryx.ai or visit our contact page.

---

**Built with ❤️ for safer infrastructure**
