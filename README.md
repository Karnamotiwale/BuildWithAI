# BuildWithAI — React Landing Page

A fully componentized React landing page for the BuildWithAI live coding program for teens in India.

---

## 📁 Project Structure

```
buildwithai/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navbar/
│   │   │   ├── Navbar.js
│   │   │   └── Navbar.css
│   │   ├── Hero/
│   │   │   ├── Hero.js
│   │   │   └── Hero.css
│   │   ├── Problem/
│   │   │   ├── Problem.js
│   │   │   └── Problem.css
│   │   ├── Portfolio/
│   │   │   ├── Portfolio.js
│   │   │   └── Portfolio.css
│   │   ├── Curriculum/
│   │   │   ├── Curriculum.js
│   │   │   └── Curriculum.css
│   │   ├── Instructor/
│   │   │   ├── Instructor.js
│   │   │   └── Instructor.css
│   │   ├── Logistics/
│   │   │   ├── Logistics.js
│   │   │   └── Logistics.css
│   │   ├── Pricing/
│   │   │   ├── Pricing.js
│   │   │   └── Pricing.css
│   │   ├── Guarantee/
│   │   │   ├── Guarantee.js
│   │   │   └── Guarantee.css
│   │   ├── FAQ/
│   │   │   ├── FAQ.js
│   │   │   └── FAQ.css
│   │   ├── FinalCTA/
│   │   │   ├── FinalCTA.js
│   │   │   └── FinalCTA.css
│   │   └── Footer/
│   │       ├── Footer.js
│   │       └── Footer.css
│   ├── constants/
│   │   └── data.js          ← All page content (text, lists, prices)
│   ├── hooks/
│   │   ├── useReveal.js     ← Scroll-reveal IntersectionObserver hook
│   │   └── useCountUp.js    ← Animated number counter hook
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css            ← Global reset, animations
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ installed ([download here](https://nodejs.org))

### Setup

```bash
# 1. Navigate into the project folder
cd buildwithai

# 2. Install dependencies
npm install

# 3. Start the development server
npm start
```

The app will open at **http://localhost:3000**

---

## ✏️ How to Customize

### Change Text / Content
All copy, lists, prices, and feature bullets live in one file:
```
src/constants/data.js
```
Edit this file to update any section content without touching component code.

### Change Colors
Design tokens (all hex values) are defined at the top of `src/constants/data.js` as the `COLORS` object. Individual components import these where needed.

Global color variables are also referenced in each component's CSS file.

### Add a New Section
1. Create a new folder: `src/components/MySectionName/`
2. Add `MySectionName.js` and `MySectionName.css`
3. Import and add the component in `src/App.js`

### Change Prices / Seats
- Prices: `src/constants/data.js` → `EARLYBIRD_FEATURES`, `STANDARD_FEATURES`
- Seat count target: `src/components/Pricing/Pricing.js` → `useCountUp(14, triggered)` (change `14`)
- Progress bar %: `src/components/Pricing/Pricing.js` → `setBarWidth(70)` (change `70`)

---

## 🔧 Tech Stack
- React 18
- Plain CSS (no Tailwind, no CSS-in-JS)
- Zero external UI libraries
- Custom hooks: `useReveal`, `useCountUp`

---

## 📦 Build for Production

```bash
npm run build
```

Output will be in the `/build` folder — ready to deploy to Netlify, Vercel, or GitHub Pages.
