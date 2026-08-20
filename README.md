# 🪢 Raksha Bandhan Personal Scrapbook & Gift Website

A beautiful, emotional, cinematic, and mobile-first responsive personal digital scrapbook website built with React, Vite, Tailwind CSS, Framer Motion, and Canvas Confetti as a special Raksha Bandhan gift for your sister.

---

## 🌟 Features Included

1. **Cinematic Opening Screen**: Dark elegant background with floating particles, sequential text reveal, and an "Enter Our Story →" button with mobile skip support.
2. **Hero Section**: Framed sibling portrait placeholder, custom subtitle, and smooth scroll indicators.
3. **Our Story Timeline**: 5 expandable interactive timeline chapters (*When We Were Kids*, *Growing Up Together*, *The Crazy Moments*, *The Memories We Made*, *Still Together ❤️*).
4. **Childhood Memories Masonry Gallery**: Fullscreen touch-friendly Lightbox viewer with dates, captions, and memory descriptions.
5. **Little Moments, Big Memories Cards**: 7 categorized highlight cards with reveal animations on hover and tap.
6. **Things Only We Understand (Inside Jokes)**: Interactive cards for inside jokes, daily banter, and playful polls.
7. **Things I Don't Say Often (Emotional Reveal)**: Step-by-step emotional text reveal with soft glowing backdrop.
8. **Happy Raksha Bandhan Special Section**: Interactive Rakhi tying ceremony with glowing particle explosion and hidden promise reveal.
9. **Our Memory Vault**: Filterable media gallery (*All*, *Childhood*, *Family*, *Funny*, *Celebrations*, *Recent*) supporting photos and videos.
10. **Floating Music Player**: Ambient soundtrack player with Play/Pause, volume slider, track title, and Web Audio synth fallback.
11. **Handwritten Letter**: Paper card fold-out letter styled with custom cursive fonts.
12. **Memory Counters**: Viewport scroll statistics (*∞ Memories*, *1000+ Laughs*, *∞ Fights*, *1 Sister*).
13. **One Last Surprise**: Fullscreen interactive grand finale modal with darkening background, rising hearts, and confetti fireworks.
14. **Final Framed Photo**: Closing heartwarming message and image frame.
15. **Minimal Footer**: Clean, emotional closing statement.

---

## 🛠️ How to Customize Your Content easily

All content for the website is stored in a single configuration file:

📁 **`src/data/config.js`**

### 1. Update Names
Open `src/data/config.js` and change the names at the top:
```javascript
sisterName: "Priya",  // Replace with your sister's name
brotherName: "Rahul",  // Replace with your name
```

### 2. Replace Photos & Videos
Place your personal photos or videos in the `public/assets/` folder, then reference them in `src/data/config.js`:
- Hero Photo: `image: "/assets/my_hero_photo.jpg"`
- Timeline Chapter Photos: `image: "/assets/photo_chapter1.jpg"`
- Childhood Gallery: Update items in `childhoodMemories` array
- Memory Vault: Add photos and video clips to `memoryVault` array

### 3. Change Personal Letter
In `src/data/config.js`, edit the `letter` object:
```javascript
letter: {
  salutation: "Dear Sister,",
  paragraphs: [
    "Your custom message paragraph 1...",
    "Your custom message paragraph 2...",
  ],
  signature: "Rahul ❤️"
}
```

### 4. Background Music
Replace the music link in `src/data/config.js`:
```javascript
music: {
  title: "Your Sister's Favorite Song 🎵",
  src: "/assets/favorite_song.mp3" // Place your mp3 in public/assets/
}
```

---

## 🚀 Running Locally

To run the app on your computer:

```bash
# 1. Install dependencies (if not already installed)
npm install

# 2. Start the development server
npm run dev
```

Open the displayed `http://localhost:5173` URL in your browser or phone to view the app!

---

## 📦 Build & Deployment

To create a production build ready to deploy on Vercel, Netlify, or GitHub Pages:

```bash
npm run build
```

The output will be created inside the `dist/` folder.
