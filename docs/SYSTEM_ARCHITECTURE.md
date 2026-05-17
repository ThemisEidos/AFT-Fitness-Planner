# System Architecture - AFT Fitness Planner

## Overview
The AFT Fitness Planner is a Single Page Application (SPA) built with vanilla web technologies. It is designed to be completely portable and offline-capable.

## Component Breakdown

### 1. Presentation Layer (HTML/CSS)
- **index.html**: The entry point and main structure of the SPA.
- **Modular CSS**: Styles organized by component (layout, buttons, exercise-cards, etc.) to ensure maintainability without a preprocessor.

### 2. Logic Layer (JavaScript)
- **app.js**: Main application entry point; handles routing/view switching.
- **ui.js**: DOM manipulation and event listeners.
- **storage.js**: Interface for `localStorage` to save user progress (e.g., checkboxes).
- **workout.js**: Logic for manual workout building.
- **exercises.js**: Logic for filtering and searching the exercise library.

### 3. Data Layer (JSON)
- **exercises.json**: A structured database of exercises, categories, and their mapping to AFT events.
- **aft_events.json**: Reference data for AFT events and scoring standards.

## Data Flow
1. User interacts with the UI.
2. `ui.js` captures the event.
3. Relevant logic module (`exercises.js`, `workout.js`) processes the request.
4. If state changes, `storage.js` updates `localStorage`.
5. UI updates to reflect the new state.

## Offline Strategy
All assets are local. No external calls are made. This ensures the tool works in field environments without internet access.
