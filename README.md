# ploy-jai (ปล่อยใจ)

Free calming web app with guided breathing, 5 senses grounding, letting thoughts float, body scan and gratitude, with soft 3D visuals. Thai, English and Chinese. No data stored, works offline.

**Open it:** https://keng14.github.io/ploy-jai/

## Exercises
- **Breathe / หายใจ**: follow the glowing orb, several breathing patterns
- **5 senses / 5 สัมผัส**: find things around you with each sense to come back to now
- **Let it float / ปล่อยความคิด**: put each thought on a leaf and watch it drift down the stream
- **Body scan / สแกนร่างกาย**: relax from feet to head
- **3 good things / ขอบคุณ 3 อย่าง**: recall three good things from today

## Display and accessibility
- Light, dark or automatic theme, and text size A / A+ / A++, on the first page and in Settings.
- Text and controls meet WCAG AA contrast in both themes; touch targets are at least 44px; visible focus; respects reduced motion.
- These choices are not saved: they reset when the app is reopened.

## Sound
Tap the speaker button at the top to turn sound on (off by default). Each exercise gets its own soft background (warm pad, forest, stream, wind) plus small effects for steps, leaves and finishing. Volume is in Settings. Everything is synthesised with the Web Audio API, so there are no audio files and it works offline.

## Privacy and offline
- Stores nothing: no accounts, no history, no localStorage.
- Makes no network requests (system fonts, bundled Three.js in `vendor/`).
- Installable PWA. Open it once online, then it works offline.

## Install on your phone
- iPhone (Safari): Share, then "Add to Home Screen"
- Android (Chrome): menu ⋮, then "Install app"

## Updating
Change the files, then bump `CACHE` in `sw.js` (for example `pai-jai-v15` to `pai-jai-v16`) so installed apps pick up the new version.

Not a treatment. If you feel very distressed, call 1323 (Thai mental health hotline, 24h), 1669, or your local emergency number.
