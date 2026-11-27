# Ebb

A destress companion that follows the typical cortisol day. One page, no build step, no server.

- Ordered suggestions for the current time of day, each with numbered steps and the study behind it
- Day planner: add activities ("workout 10-12", "interview 3pm"); Ebb prepares you before and helps you recover after
- One-tap stress rating, used to learn what calms you
- Learns your usual weekdays and offers them as one-tap entries
- Copy and restore your data to move it between devices
- `nudges.ics` adds three daily calendar alerts (13:45, 15:00, 20:00), since the page cannot notify

## Put it on your phone

1. Create a public repository called `ebb` and upload every file in this folder to its root.
2. In the repository: Settings, Pages, Source "Deploy from a branch", branch `main`, folder `/ (root)`, Save.
3. After a minute, open `https://<your-username>.github.io/ebb/` in Safari on the iPhone.
4. Share, then "Add to Home Screen". It opens full screen and works offline.

## Good to know

- Everything you log stays on the device, in the browser's local storage. Nothing is sent anywhere, and the repository holds no personal data.
- Because of that, the phone version does not share its history with the copy inside Claude.
- This version cannot send notifications: an iPhone web app needs a push server for that. The calendar file under "Nudges" is the substitute.
- It is general information drawn from studies of healthy adults, not medical advice.
- When you upload a new `index.html`, also change `VERSION` in `sw.js` so phones pick it up cleanly.
