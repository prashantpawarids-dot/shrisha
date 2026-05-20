# Shrisha Consultancy – Premium Architecture & Interior Design Website

A premium, ultra-modern website for Shrisha Consultancy, a luxury architecture and interior design consultancy brand.

## 🎨 Design Features

### Visual Aesthetics
- **Dark Premium Theme**: Deep charcoal/black background (#0f0f0f) with gold accents (#d4af37)
- **Minimalist Elegance**: Clean, spacious layouts with sophisticated typography
- **Glassmorphism Effects**: Frosted glass borders and subtle transparency effects
- **Gradient Accents**: Smooth gold-to-yellow gradients on key elements

### Interactive Elements
- **Smooth Scroll Animations**: Fade-in and slide transitions on scroll
- **Hover Effects**: Elevated cards with shadow effects and color transitions
- **Floating Elements**: Animated background orbs and parallax effects
- **Cinematic Hero**: Full-screen hero section with animated background

## 📱 Sections Included

### 1. **Header/Navigation**
- Fixed sticky header with scroll detection
- Desktop navigation with gold highlights
- Mobile-responsive button-based menu
- CTA button with hover effects

### 2. **Hero Section**
- Cinematic full-screen design
- Animated gradient text
- Dual CTA buttons (primary + secondary)
- Scroll indicator with animation
- Animated background orbs

### 3. **About Section**
- Company description and values
- Key statistics (200+ projects, 15+ years, 50+ team)
- Image showcase area with placeholder
- Scroll-triggered animations

### 4. **Services Section**
- 4 Service Cards (Architecture, Interior Design, Consultation, Renovation)
- Service icons and descriptions
- Feature lists with bullet points
- Hover animations and elevation effects

### 5. **Featured Projects**
- Project portfolio with filterable categories
- 6 Pre-loaded projects across categories
- Category filter buttons
- Image placeholders with descriptions
- Location and category labels

### 6. **Testimonials**
- Client testimonial carousel
- 4 Sample testimonials with star ratings
- Navigation dots for carousel control
- Statistics display (98% satisfaction, 1500+ clients, 8+ awards)

### 7. **Process Timeline**
- 6-step design process
- Vertical timeline with connecting line
- Step cards with icons and descriptions
- Alternating left/right layout for desktop

### 8. **Contact Section**
- Contact information (Email, Phone, Address, Hours)
- Social media links
- Contact form with all fields
  - Name, Email, Phone, Project Type, Message
  - Form validation and submission
- Interactive form inputs with focus effects

### 9. **Footer**
- Brand information
- 4 Link sections (Company, Services, Resources, Legal)
- Copyright information
- Scroll-to-top button
- Social links

## 🛠️ Technical Stack

### Frontend
- **Framework**: Next.js 16 with App Router
- **UI Library**: Tailwind CSS with custom design tokens
- **Animations**: Framer Motion
- **Intersection Observer**: react-intersection-observer for scroll animations
- **Typography**: Geist font family

### Design System
- **Color Palette**: 
  - Primary: #0f0f0f (Charcoal Black)
  - Accent: #d4af37 (Gold)
  - Neutrals: #1a1a1a, #2a2a2a, #3a3a3a, #ffffff
- **Typography**: 
  - Headings: Light weight (300) with wide letter-spacing
  - Body: Light weight with relaxed line height
  - All text tracking-widest for premium feel

## ✨ Key Features

### Animations
- ✓ Smooth fade-in on scroll
- ✓ Staggered element animations
- ✓ Hover elevation and color transitions
- ✓ Animated background orbs with opacity breathing
- ✓ Carousel dot navigation
- ✓ Form focus effects

### Responsiveness
- ✓ Fully responsive across all devices
- ✓ Mobile-first approach
- ✓ Tablet and desktop optimizations
- ✓ Touch-friendly interactive elements
- ✓ Optimized font sizes for all screen sizes

### Performance
- ✓ Next.js optimizations
- ✓ Image lazy loading
- ✓ CSS animations over JS
- ✓ Efficient component splitting
- ✓ SEO-optimized metadata

### UX/Accessibility
- ✓ Semantic HTML structure
- ✓ ARIA labels for interactive elements
- ✓ Keyboard navigation support
- ✓ Proper color contrast ratios
- ✓ Focus states for accessibility

## 🚀 Deployment

### Vercel Deployment
The website is optimized for Vercel deployment:

```bash
# Deploy to Vercel
vercel deploy
```

### Environment Variables
None required for basic functionality.

## 📦 Installation & Setup

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start
```

## 🎯 Customization

### Colors
Edit `/app/globals.css` CSS custom properties to change the color scheme:
```css
:root {
  --background: #0f0f0f;
  --primary: #d4af37;
  --foreground: #ffffff;
  /* ... more colors */
}
```

### Content
Update component content in:
- `/components/about.tsx` – About information
- `/components/services.tsx` – Service descriptions
- `/components/projects.tsx` – Portfolio projects
- `/components/testimonials.tsx` – Client testimonials
- `/components/contact.tsx` – Contact details

### Images
Replace emoji placeholders with actual images:
1. Add images to `/public/images/`
2. Update component imports to use `Image` from Next.js
3. Replace emoji placeholders with actual image paths

## 📄 File Structure

```
/app
  ├── layout.tsx          # Root layout with metadata
  ├── page.tsx            # Main page with all sections
  └── globals.css         # Global styles and design tokens
/components
  ├── header.tsx          # Navigation header
  ├── hero.tsx            # Hero section
  ├── about.tsx           # About section
  ├── services.tsx        # Services section
  ├── projects.tsx        # Portfolio section
  ├── testimonials.tsx    # Testimonials section
  ├── process.tsx         # Process timeline
  ├── contact.tsx         # Contact form section
  └── footer.tsx          # Footer section
```

## 🎨 Design Inspiration

The website draws inspiration from premium architecture and interior design brands, featuring:
- Minimalist dark aesthetic with gold accents
- Spacious, breathing layouts
- Focus on visual hierarchy
- Subtle animations for engagement
- Professional, sophisticated typography

## 📱 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🔐 SEO & Metadata

- ✓ Optimized meta tags
- ✓ Open Graph tags
- ✓ Structured data ready
- ✓ Mobile viewport configured
- ✓ Theme color specified

## 📞 Support

For customizations, feature additions, or deployment support, contact the development team.

---

**Status**: ✅ Production Ready | **Last Updated**: 2026 | **Version**: 1.0
