# Ebb

A destress companion that follows the typical cortisol day. It runs entirely in the browser: everything you log stays on the device and is never uploaded.

- Opens on one clear instruction for the current time of day, with numbered steps. The research behind each step is one tap away.
- Day planner: add activities by typing ("workout 10-12", "dentist 4pm") or tapping. Ebb prepares you before and helps you come down after.
- One-tap stress rating, used to learn what calms you and when your days run hot.
- Learns your usual weekdays and offers them as one-tap entries.
- Works offline after the first visit and can be added to a phone's home screen.

## Install on an iPhone

1. Open https://rempemat-eng.github.io/ebb/ in Safari.
2. Tap Share, then "Add to Home Screen".
3. Open Ebb from the home screen.

## Run locally

```
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Good to know

- The page cannot send notifications: an iPhone web app needs a push server for that. `nudges.ics` adds three daily calendar alerts (13:45, 15:00, 20:00) as a substitute; the button is under "Nudges" in the app.
- "Copy my data" and "Restore from a copy", under "What Ebb has learned about you", move your history between devices.
- General information drawn from studies of healthy adults. It is not medical advice. Sources are listed in the app under "The research behind this".
