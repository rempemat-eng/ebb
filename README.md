# Ebb

A destress companion that follows the typical cortisol day. It runs entirely in the browser: everything you log stays on the device and is never uploaded.

Three tabs at the bottom:

- **Now**: one clear instruction for the current time of day, with numbered steps, and a one-tap stress rating from 1 to 5. The research behind each step is one tap away.
- **Add**: type your day the way you would say it. Several things in one go are fine, with or without a shared time frame: "10-2 gym, lunch, meeting", "gym and study this morning", "interview at 3pm", "two coffees, slept badly". Undo is one tap. Activities can also be added by tapping.
- **Tracker**: a week of average stress per day, a timeline of each day (activities, ratings, what you did), and what Ebb has learned about your rhythm.

It also learns your usual weekdays and offers them as one-tap entries, works offline after the first visit and can be added to a phone's home screen.

## How it learns

Everything is learned on the device, from what you log. Nothing is sent anywhere.

- **Which techniques work for you.** After a technique you rate your stress. Ebb compares how far it fell with how far it usually falls from that level, so a technique gets no credit for a drop that would have happened anyway. Tense and calm moments are tracked separately, recent ratings count more, and untested techniques get a small bonus so the estimate keeps improving.
- **A forecast of your stress.** A ridge regression is refitted on all your ratings each time you save. It uses the time of day, weekday or weekend, what you were doing, coffee, a short night, time outside and how long the day has been. It starts after 8 ratings, warns you before a stretch that usually runs tense, and lists the patterns it found in the Tracker.
- **The order of suggestions** also depends on how recent your last rating is, how many minutes are left before the next thing in your plan, and how demanding the day has been.

These are small statistical models written in plain JavaScript in `index.html`, not a hosted AI model: a static page has no server that could hold a key.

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

- The page cannot send notifications: an iPhone web app needs a push server for that. `nudges.ics` adds three daily calendar alerts (13:45, 15:00, 20:00) as a substitute; the button is under "Nudges" in the Tracker tab.
- "Copy my data" and "Restore from a copy", under "Your data" in the Tracker tab, move your history between devices.
- Your data lives in the browser's storage for this address, not in the repository, so updating the files here does not touch it. Ebb also keeps a copy from each of the last two days.
- The text box is read by fixed rules in the page, not by an AI model. If it cannot place something, it says so and asks for a time.
- General information drawn from studies of healthy adults. It is not medical advice. Sources are listed in the app under "The research behind this".
