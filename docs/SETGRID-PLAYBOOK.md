# Setgrid playbook

Last updated: 28 November 2026

How to talk about Setgrid, how it looks, and how to show it. Use this for the product page,
store listings, ads and any other asset. Sources: the app repo (`fittrack`: README,
`android/play-store/listing.md`, `docs/monetization.md`) and the page in this repo (`/setgrid`).

## 1. The product in one line

**Setgrid is your gym log and food coach in one app.**

Log your sets in seconds, let the app tell you when to add weight, and snap a photo of your
meal to see the calories. Once a week an AI coach (Claude) reads your training, body and food
and comes back with concrete changes.

- Name: **Setgrid**. One word, capital S only. Not SetGrid, not Set Grid. (Formerly FitTrack: never use that name in public.)
- Store name: *Setgrid: Gym & Food Coach*.
- Category: Health & Fitness. Platforms: iPhone, Apple Watch, Android, web.
- Languages: English, Nederlands, Deutsch, Français, Español, Português.
- Maker: Mobile Growth Studio, Hilversum.
- Status: in testing. Not in the stores yet.

## 2. Who it is for

**The regular lifter who also wants their food sorted.** Trains 2 to 4 times a week, follows a
programme, already uses (or has given up on) a logging app plus a separate calorie app.

| They want | They are tired of |
|---|---|
| To log a set in two taps and get on with it | Apps that need ten taps per set |
| To know when to add weight | Guessing, or stalling for months |
| To hit calories and protein without weighing everything | Typing every ingredient into a food database |
| One honest weekly verdict | Dashboards full of charts and no advice |

Not for: competitive powerlifters who need full periodisation, or people looking for video classes.

## 3. Positioning

**Against Strong / Hevy (gym logs):** the same fast logging, plus food and a coach. They stop at the log.

**Against MyFitnessPal / Yazio (food apps):** a photo instead of a database search, and it knows what you trained.

**Against a personal trainer:** a weekly review for a fraction of the price. Never claim it replaces one.

What only Setgrid has, in this order:

1. **Gym and food in one place**, so the advice uses both.
2. **A weekly AI coach review** with concrete changes, not just charts.
3. **Photo calorie tracking.**
4. **Automatic progression** (hit the top of the rep range, weight goes up next time).
5. **A generous free tier**: logging, Apple Watch, Health sync and the exercise library are never behind a paywall.

## 4. Messages

Lead with one pillar per asset. Headline = the benefit, body = how it works.

| Pillar | Headline | Proof |
|---|---|---|
| Train | Log sets in seconds | Previous weights, kg, reps, a tick. Rest timer. Automatic progression. |
| Eat | Hit your calories and protein | Photo calorie tracking. Daily targets for recomp, cut or bulk. Meal plan and shopping list. |
| Progress | See your body change | Weekly check-in for weight and waist, trend charts, goals. |
| Coach | Your AI coach | Weekly review of training, body and food, with changes for next week. |
| Fits your life | Never miss a session | Calendar with backup days. Swap any exercise in one tap. |

Feature order on pages and in store screenshots (same as the seven screenshots):
workout, progress, coach, calendar, food, shopping list, swap.

## 5. Voice

Direct, concrete, no jargon. Talk like a training partner who knows their stuff.

- Say what happens: "Hit the top of the rep range and Setgrid adds weight next time."
- Short sentences. Second person ("you", "your").
- Numbers and specifics over adjectives.
- No hype words: revolutionary, ultimate, game-changing, unlock, transform, journey.
- No shame, no before/after bodies, no weight-loss promises.
- Call the coach "your AI coach" or "Claude". It is "coached by Claude", not "powered by AI magic".

| Do | Don't |
|---|---|
| Log your sets in seconds. | Experience seamless, effortless workout tracking. |
| Skipped Saturday? Sunday counts. | Our flexible scheduling adapts to your lifestyle. |
| They are estimates. You can correct every line. | 100% accurate AI nutrition analysis. |

## 6. Claims: what we can and cannot say

- **Not medical advice.** Every long-form asset carries: "Setgrid gives general fitness and nutrition guidance. It is not medical advice."
- **AI output is an estimate.** Photo calories, the coach and the meal plan can be wrong. Say "estimates" and "suggestions".
- **Price:** while in testing, say "free while in testing, no ads, no in-app purchases". Do not publish the planned prices (monthly €4,99, yearly €29,99, lifetime €79,99) until the paywall ships.
- **Availability:** "Coming soon to the App Store and Google Play". No dates.
- **Privacy: open point, fix before launch.** The app README and Play listing say all data stays on the device with no account. The product page FAQ and terms say data is stored with Cloudflare in the EU and synced between devices. Pick one, then make the page, the terms, the listing and the Play "Data safety" form say the same thing. Until then, make no privacy claim in ads.
- Never use Apple, Samsung or Google logos. Device names are fine in text.

## 7. Look

Dark, calm, one accent. Tokens live in `src/app/setgrid/setgrid.css`.

| Token | Value | Use |
|---|---|---|
| Background | `#061220` to `#03080f` | Page, with a soft cyan glow at the top |
| Text | `#eaf4f8` | Headlines and body |
| Muted | `#9fb3c0` | Secondary text |
| Accent (cyan) | `#22d3ee` | Labels, links, primary button |
| Green | `#4ade80` | Done, ticks, positive numbers. Matches the app. |

- App icon: `public/setgrid/icon-512.png`, rounded, never recolored.
- Type: the site font, semibold headlines, tight tracking.
- Buttons: pills. One primary (cyan) per view.
- Screens: always **real app screenshots** (`public/setgrid/shots/<lang>/1…7.jpg`), in the language of the page. Never a redrawn or invented UI.

## 8. Device mockups

Three devices, drawn in CSS, no image files. Components in `src/components/setgrid/devices.tsx`.

| Device | Role | Details that make it read right |
|---|---|---|
| **iPhone 18 Pro** | Lead device. Hero center, most features. | Smaller Dynamic Island, light titanium rail, Camera Control key |
| **Galaxy S26 Ultra** | The Android proof. | Squarer corners, punch-hole camera, dark titanium, keys on the right only |
| **iPhone Duo** | The "every screen" moment. | Closed: cover screen. Open: two screens side by side across the hinge |

Rules:

- iPhone leads. The Galaxy sits behind or beside it, never in front.
- The Duo opens and closes. Do not show it only closed: closed it just looks like a small phone.
- The Duo's open view shows two app screens next to each other. The app does not have a real two-pane layout yet. Replace with a real wide screenshot once it exists.
- When a newer flagship ships (Galaxy S27 is expected early 2027), swap the name and the frame, not the layout.

Motion:

- Devices rise in once when they scroll into view, then float slowly. The hero iPhone cycles through the seven screens. The Duo unfolds, holds, folds.
- Slow and calm: nothing faster than half a second, no bounce, no spin.
- With "reduce motion" on, everything is still: the iPhone shows the workout screen, the Duo stays open.

## 9. Where it lives

| What | Where |
|---|---|
| Product page | `/setgrid/<lang>` (en, nl, de, fr, es, pt) |
| Page copy | `src/content/setgrid/<lang>.ts` |
| Screenshots | `public/setgrid/shots/<lang>/` |
| Store listing copy | app repo, `android/play-store/listing.md` |
| Pricing plan | app repo, `docs/monetization.md` |
| Support | `/setgrid/<lang>/support`, info@mobilegrowthstudio.com |

Change a message here first, then in the page copy and the store listing, in all six languages.
