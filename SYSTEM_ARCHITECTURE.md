# SYSTEM ARCHITECTURE

## Overview
The AFT Fitness Planner is a static client-side web application with no backend services.

## Layers
1. Presentation Layer
- `index.html`
- `src/css/styles.css`

2. Logic Layer
- `src/js/app.js`
- Handles view switching, data loading, filtering, rendering, and local checkbox persistence.

3. Data Layer
- `src/data/exercises.json`
- `src/data/aft_events.json`

## Runtime Behavior
1. Browser loads `index.html`.
2. `app.js` initializes sections and loads JSON reference data.
3. UI renders AFT events and exercise lists.
4. User checkbox state is saved in `localStorage`.

## Constraints
- Pure HTML/CSS/JavaScript only
- No APIs and no network dependency beyond local file assets
