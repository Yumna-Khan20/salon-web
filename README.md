# Velvet Glow Beauty Salon

A luxurious 7-page static website for a women's beauty salon — pure HTML, CSS, and vanilla JavaScript. Ready to deploy on Netlify, Vercel, or GitHub Pages.

## Pages
- `index.html` — Home (hero, services, showcase, testimonials, stylists)
- `services.html` — Full services menu with pricing
- `book.html` — Appointment booking form (with validation)
- `gallery.html` — Pinterest-style gallery with lightbox
- `offers.html` — Bridal package, VIP membership, seasonal offers
- `about.html` — Brand story, stats, values
- `contact.html` — Contact form, map, FAQ

## Tech
- HTML5, CSS3 (custom design tokens, glassmorphism, gradients)
- Vanilla JavaScript (no frameworks)
- Google Fonts: Playfair Display, Cormorant Garamond, Inter
- Fully responsive (mobile, tablet, desktop)

## Deploy

### Netlify / Vercel
Drag the entire folder into Netlify Drop, or import to Vercel — no build step required.

### GitHub Pages
1. Push the folder to a GitHub repo
2. Settings → Pages → Source: `main` branch, root folder
3. Done

## Local Preview
Just open `index.html` in your browser, or run:
```
python3 -m http.server 8000
```

## Structure
```
velvet-glow/
├── index.html
├── services.html
├── book.html
├── gallery.html
├── offers.html
├── about.html
├── contact.html
├── css/style.css
├── js/main.js
└── images/
```
