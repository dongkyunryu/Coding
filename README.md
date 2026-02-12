# Stock Auto-Trading Frontend MVP

## Setup
```bash
npm install
cp .env.example .env
npm run dev
```

## Environment variables
- `VITE_API_BASE_URL` - base URL for backend API.

Create `.env`:
```bash
VITE_API_BASE_URL=http://localhost:8080
```

## Scripts
- `npm run dev`
- `npm run build`
- `npm run lint`
- `npm run preview`

## Manual test checklist
1. Open Dashboard and verify broker status badge loads.
2. Confirm Dashboard handles API error state when backend down.
3. Run scanner preset and verify rows render.
4. Click scanner row and confirm redirect to `/strategy` with symbol populated.
5. Add nested Entry groups >2 levels; verify rendering and edits persist.
6. Add/Edit/Delete conditions in Entry and Exit.
7. Save strategy without TP/SL in Exit and verify validation error.
8. Add TP+SL in Exit, save strategy, then load from saved list.
9. Start trade in SIMULATION and verify start endpoint call + status RUNNING.
10. Stop trade and verify stop endpoint call + status STOPPED.
11. Set dailyPnL >= target and verify auto-stop banner appears.
12. Toggle LIVE mode and complete two-step confirmation.
13. Open Logs page, apply filters and pagination.
14. Open log detail modal and inspect payload.
