# PilahKu ♻️ — Sort Smarter, Waste Less

**Arbiter Hacks V1 · Theme Track: Rethinking Waste**

PilahKu is a bilingual (English/Indonesian) waste-sorting helper built for Indonesian
households and schools. In Indonesia, most waste still goes to landfill mixed together,
even though neighbourhood waste banks (*bank sampah*) will buy sorted recyclables by
weight. The biggest barrier is simple: people don't know which bin an item belongs in,
or how to prepare it. PilahKu fixes that in seconds.

## What it does

1. **"Where does this go?"** — Type any item in English or Indonesian
   (*plastic bottle*, *botol plastik*, *kulit pisang*, *baterai*, *minyak jelantah*…)
   and get the right bin (recycle / compost / hazardous B3 / residual), how to prepare
   it, and why it matters. 24 common items are covered, with quick-tap examples and a
   helpful fallback rule for unknown items.
2. **Impact calculator** — Enter kilograms sorted per material and see estimated
   CO₂e avoided, tree-equivalent, and bank sampah value in rupiah. Motivation works
   better with numbers.
3. **Sorting log & schedule** — Record drop-offs and the day you take them to the
   waste bank. Stored in `localStorage`: no account, no server, works offline.

## How to run

No build step, no dependencies. Either:

- Open `index.html` directly in a browser, or
- Serve the folder: `python3 -m http.server 8000` then visit `http://localhost:8000`.

## Tech

Plain HTML, CSS and vanilla JavaScript — deliberately dependency-free so it runs on
low-end phones and school computers, and can be hosted anywhere for free
(GitHub Pages, Netlify, etc.).

## Notes on data

Emission factors and bank sampah prices are educational estimates (real prices vary by
city). The item guidance follows common Indonesian bank sampah / B3 hazardous-waste
practice.

## AI disclosure

This project was built with AI assistance (Muse, an AI assistant) at the direction of
Abdulloh Abdulloh, a high-school student in Indonesia, who chose the problem, the
features, and reviewed the result. The AI helped write the code and text; the idea,
local context (bank sampah, minyak jelantah, B3 waste), and final decisions are the
student's.

## What's next

- Photo recognition to identify items from a camera snapshot.
- A map of nearby bank sampah locations and opening days.
- School leaderboard: classes compete on kilograms diverted.
- More items and regional languages.
