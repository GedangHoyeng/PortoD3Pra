# Portfolio Website — Irsyaduddin Nur Wahid

Premium portfolio website built with pure HTML5, CSS3, and Vanilla JavaScript. Dark mode default with glassmorphism design, smooth animations, and full responsiveness.

## Features

- Single Page Application (SPA) — smooth scrolling navigation
- Dark mode with professional blue accent
- Glassmorphism cards with soft shadows
- Fully responsive (Desktop, Laptop, Tablet, Mobile)
- Scroll reveal animations (Fade, Slide, Scale)
- Typewriter effect in hero section
- Animated skill progress bars
- Counter animation for statistics
- Auto-rotating testimonial carousel
- Contact form with JavaScript validation
- Interactive floating background particles
- Mouse parallax effect on hero image
- Ripple button effect
- Back to top button
- Mobile-friendly hamburger menu
- SEO optimized with semantic HTML
- Accessibility friendly (ARIA labels, keyboard nav)
- CSS Variables for easy customization

## Project Structure

```
portfolio/
│
├── index.html                  # Main HTML (all sections)
├── assets/
│   ├── css/
│   │   ├── style.css           # Main styles (design tokens, layout)
│   │   └── responsive.css      # Responsive breakpoints
│   ├── js/
│   │   ├── app.js              # App logic (nav, carousel, form)
│   │   └── animation.js        # Animations (reveal, typing, counter)
│   ├── images/                 # Your images go here
│   └── icons/                  # Your icons go here
│
└── README.md                   # This file
```

## How to Run

1. Clone or download this repository
2. Open `index.html` in your browser

No build tools or server required. Works directly in the browser.

### Local Server (Optional)

For best results, use a local server:

**VS Code Live Server:**
```
Right-click index.html → Open with Live Server
```

**Python:**
```bash
python -m http.server 8000
# Open http://localhost:8000
```

**Node.js:**
```bash
npx serve .
# Open http://localhost:3000
```

## How to Customize Data

### Change Personal Info

Edit `index.html`:

- **Name:** Search for "Irsyaduddin Nur Wahid" and replace with your name
- **Title:** Update the `<title>` tag
- **Description:** Update meta description and hero description text
- **Email/Phone/Location:** Update in About section and Contact section

### Change Profile Photo

Replace the SVG placeholder images with your actual photos:

- **Hero image:** `<img>` inside `.hero-img-wrapper`
- **About image:** `<img>` inside `.about-img-wrapper`

Place your images in `assets/images/` and update the `src` attributes.

### Change Social Media Links

Search for `href="#"` on social link elements and replace with your actual profile URLs.

## How to Change Colors

Edit CSS Variables in `assets/css/style.css` (`:root` selector):

```css
:root {
  --color-bg: #0a0a0f;              /* Background color */
  --color-accent: #3b82f6;           /* Primary accent (blue) */
  --color-accent-hover: #2563eb;     /* Accent hover state */
  --color-gradient-1: #3b82f6;       /* Gradient start (blue) */
  --color-gradient-2: #8b5cf6;       /* Gradient middle (purple) */
  --color-gradient-3: #06b6d4;       /* Gradient end (cyan) */
  --color-text-primary: #f1f5f9;     /* Main text color */
  --color-text-secondary: #94a3b8;   /* Secondary text color */
}
```

## How to Add a Project

1. Copy an existing `.project-card` block in the Projects section of `index.html`
2. Update the content:
   - Change `style="background: linear-gradient(...)"` for the thumbnail
   - Update `<i class="fas fa-...">` for the project icon
   - Change title, description, tech tags
   - Update Demo and Code links

Example:

```html
<div class="project-card reveal-slide-up">
  <div class="project-thumb">
    <div class="project-thumb-placeholder" style="background: linear-gradient(135deg, #YOUR_COLOR, #YOUR_COLOR);">
      <i class="fas fa-YOUR-ICON"></i>
    </div>
    <div class="project-overlay">
      <div class="project-overlay-links">
        <a href="#" class="project-link-btn"><i class="fas fa-external-link-alt"></i></a>
        <a href="#" class="project-link-btn"><i class="fab fa-github"></i></a>
      </div>
    </div>
  </div>
  <div class="project-body">
    <h3 class="project-title">Project Name</h3>
    <p class="project-desc">Description of your project.</p>
    <div class="project-techs">
      <span class="tech-tag">Tech1</span>
      <span class="tech-tag">Tech2</span>
    </div>
    <div class="project-actions">
      <a href="#" class="btn-sm btn-primary-sm"><i class="fas fa-external-link-alt"></i> Demo</a>
      <a href="#" class="btn-sm btn-outline-sm"><i class="fab fa-github"></i> Code</a>
    </div>
  </div>
</div>
```

## How to Deploy

### GitHub Pages

1. Create a repository named `GedangHoyeng.github.io`
2. Push all files to the repository
3. Go to Settings → Pages
4. Select branch `main` and folder `/ (root)`
5. Your site will be live at `https://GedangHoyeng.github.io`

Or for a project site:

1. Create a repository (e.g., `portfolio`)
2. Push all files to the `main` branch
3. Go to Settings → Pages
4. Select branch `main` and folder `/ (root)`
5. Your site will be live at `https://GedangHoyeng.github.io/portfolio`

### Netlify

1. Go to [app.netlify.com](https://app.netlify.com)
2. Click "Add new site" → "Deploy manually"
3. Drag and drop the `portfolio` folder
4. Your site will be live instantly at a random URL
5. Go to Site settings → Change site name to customize URL

### Vercel

1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in the portfolio directory
3. Follow the prompts to deploy

Or use the Vercel web interface:

1. Go to [vercel.com](https://vercel.com)
2. Import project → Select the portfolio folder
3. Deploy

## Technologies Used

- HTML5 (Semantic markup)
- CSS3 (Custom properties, Flexbox, Grid, Animations)
- Vanilla JavaScript (ES6+, IntersectionObserver)
- Google Fonts (Inter, Plus Jakarta Sans)
- Font Awesome 6 (Icons)

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## License

MIT License — feel free to use this for personal or commercial projects.
