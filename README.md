# Muse's Cozy Room

A cozy, interactive 2D room web app built as a personal learning project with HTML, CSS, and JavaScript. Stop by, say hello to Muse, pat her head, switch the room lighting, or click the little pixel icons for a warm reaction.

**Live demo:** [https://luster1928.github.io/chatbox.sandbox/](https://luster1928.github.io/chatbox.sandbox/)

<img width="2557" height="1267" alt="preview" src="https://github.com/user-attachments/assets/11511565-5b1f-470d-a0b1-341c9b57c023" />

## Features

- **Responsive Cozy Room:** Separate desktop (`room-bg.webp`) and portrait mobile (`room-bg-mobile.webp`) backgrounds with adaptive sizing across PC, iPad, and iPhone.
- **Optimized WebP Assets:** Lightweight desktop/mobile rooms, animated WebP Muse sprites with preserved alpha transparency and original crisp colors, and a resized `512×512` app icon for fast loading.
- **Live AI Chat :** Talks through a clean, separated API layer backed by a serverless proxy with a built-in practice-mode fallback. Muse replies in a calm, gentle companion personality who loves warm matcha and cozy headpats.
- **5 Clickable Pixel Icon Buttons:** Transparent 16-bit floating buttons in the corner—`shortcake`, `gift`, `mail`, `hourcandle`, and `lightbulb`—each triggering a custom cozy message and matching animation.
- **Tap/Click-to-Pet Muse:** Click or tap directly on Muse to play her gentle `pet.webp` animation with a subtle squish and randomized cozy replies.
- **Day / Sunset / Night Glow Toggle:** Pure-code lighting overlay (no extra image files) that smoothly shifts the room between sunlit **Day**, golden-peach **Sunset**, and soft twilight **Night**.
- **Ambient Room Life:** Muse gently strolls across the open floor, sips tea, reads her newspaper, and reacts as you type.

## Project Structure

```text
chatbox.sandbox/
├── assets/
│   ├── Art/          # App icon (512×512 icon.png) and character art
│   ├── Background/   # Desktop & mobile cozy room WebP backgrounds
│   ├── Icons/        # 5 transparent 16-bit room action icons
│   └── MuseGIF/      # Animated WebP sprites (including pet.webp)
├── index.html        # Page structure and preload hints
├── styles.css        # Responsive layout, speech bubble, and lighting glow
├── api.js            # Chat layer (practice mode & live AI switchboard)
├── script.js         # Room animations, icon reactions, pet & lighting logic
└── README.md
```

## Credits

- Room action pixel icons from **PIXEL GROVE** by `@Goemon_Tokyo` (CC0 1.0).

## About the Avatar

This site is a personal, AI-assisted learning project — a little sandbox for exploring how websites, animations, and lightweight AI chat fit together. The character is based on Meta's Muse avatar. This is an unofficial fan-made project, created for fun and practice only; it is not affiliated with or endorsed by Meta, and nothing here is for sale.
