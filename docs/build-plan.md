# Zenith — MVP Build Plan

**Target:** working, deployed v1
**Starting point:** architecture, spike validation, and full screen design already complete

---

## Phase 1 — Backend foundation + API design ✅ COMPLETE

- [x] Repo cloned, project structure created
- [x] Postgres running locally in Docker
- [x] Database connection working (`database.py`, `.env`, tested)
- [x] Database models: User, Satellite, Location, Pass, FollowedSatellite (join table)
- [x] Tables created in Postgres and verified
- [x] API design finalized for phase 1 endpoints (designed from the built screens)
- [x] `GET /api/passes` working (mock data)
- [x] `POST /api/locations` working (real, validated with Pydantic)
- [x] `GET /api/satellites` working (real catalog from the database)
- [x] Routes split into `app/routers/` (Donovan's review feedback)

---

## Phase 2 — Core logic + real data

- [x] **Brightness (backend).** Standard magnitudes for the curated satellites, `magnitude` column on Satellite, per-pass brightness estimated in the pass logic (checked against Heavens-Above)
- [x] Database migrations set up with Alembic (first migration creates all tables)
- [x] Skyfield integration wired into backend (reusing validated spike logic) — service output checked against week_passes.py
- [x] **Decide the partial-pass rule** — decided: compute the actual visible window (when it appears and fades), not rise-to-set
- [x] Seed script for the satellite catalog (replaces the hand-typed psql inserts, so Railway can be seeded too) — `python -m app.seed`
- [x] Scheduled job (APScheduler) fetching CelesTrak data — retries, 2-hour refresh rule, runs at startup and daily at 4 AM
- [x] Scheduled job computing real passes — every location × followed satellite, saved in one transaction, skips passes under a minute
- [x] Passes table populated with real, computed data — `GET /api/passes` switched from mock to real: active location, 7 local calendar days (empty days included), grouped by appear time in the location's timezone
- [x] Location CRUD fully working against the real database, including switching the active location — list (active flag + weekly pass count), create (passes computed immediately, first location auto-active), switch active, rename, delete (active reassigned, last location protected)
- [x] Followed satellites: get my list, follow, unfollow — each one triggering a recompute of that user's passes — is_followed flag on the catalog, PUT/DELETE /api/satellites/{id}/follow, repeats succeed, unfollow only touches this user's passes
- [x] Frontend project scaffolded: Vite + React + TypeScript, connected to backend — Oxlint, VITE_API_URL setting, shared apiGet helper, test page shows live data from GET /api/passes
- [x] **CORS configured for local development** so the frontend can call the backend — origins read from `FRONTEND_ORIGINS`, defaults to `localhost:5173`

---

## Phase 3 — Frontend build-out

- [x] **Clerk** — sign up / log in in the frontend, token checked in the backend, `TEST_USER_ID` replaced with the real user
- [x] Navigation pattern (navbar) built as a shared component first — top bar on wide screens, bottom tab bar on phones, active page highlighted (Pass Detail counts as Your week), links hidden during onboarding
- [x] Signed-Out Landing built — header with section links, hero with an example week, how it works, what you can see (only tracked satellites), accuracy band, sign-up/sign-in through Clerk; stacks to one column on phones
- [x] Home (week view) built — real passes for the active location, 7 local calendar days, next-pass countdown, timezone banner when the location's zone differs from the device's
- [x] Quality label (Excellent / Good / Fair) based on brightness, not max altitude — cutoffs: -2.0 or brighter / down to 0.0 / dimmer
- [x] Pass Detail built — when and where to look, plain-English summary, Appears / Peak / Fades card, how-to-watch steps (fades mid-sky vs sinks, from real data), where you're watching from with "worked out N ago", also-this-week links; another user's pass returns the same 404 as a missing one
- [x] Onboarding built — new accounts are sent to /welcome: pick a place (search or current location), pick satellites, then Home; steps unlock in order and are worked out from saved data, so refresh/back are safe
- [x] Followed Satellites built — per-satellite week stats, expandable pass list, unfollow, Add panel with checkboxes (search, categories and descriptions wait for the bigger catalog)
- [x] Saved Locations built — switch active place, rename, remove (last place can't be removed), add by search or current location via Nominatim (search on submit only, results cached, OpenStreetMap credited), device coordinates rounded to ~1 km
- [x] Settings built — account (email, manage account, sign out), 12/24-hour clock saved in the browser, about and credits, delete account (removes all data and the Clerk login, confirm by typing DELETE)
- [x] Desktop layout — Home and Places in two columns (Places' add panel always open via useIsDesktop), Pass Detail in two columns, Satellites/Settings/Onboarding in a wider centered column; phone layout unchanged
- [x] Frontend wired to real backend endpoints, not mock data — every signed-in screen reads and writes through the API with the user's Clerk token; only the landing page's "Example week" preview is static, on purpose
---

## Phase 4 — Deploy, test, polish

- [ ] **Spending limit set in Railway dashboard at signup**
- [ ] Clerk webhook / background worker to clean up after failed account deletions (tech debt)
- [ ] Sky Map built
- [ ] Backend + Postgres deployed on Railway
- [ ] Frontend deployed on Vercel
- [ ] **CORS updated for the deployed frontend and backend URLs**
- [ ] Automated tests for pass computation (validated against known-good spike values)
- [ ] Empty state handled
- [ ] Error state handled
- [ ] README finalized
- [ ] Demo account seeded, credentials in README
- [ ] **License added to repo (likely MIT)**
- [ ] Architecture doc updated to reflect final implementation

