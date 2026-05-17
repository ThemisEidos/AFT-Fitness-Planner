# Development Rules - AFT Fitness Planner

## 1. Technical Constraints
- **Pure Technology Stack**: Only HTML, CSS, and Vanilla JavaScript.
- **Zero External Dependencies**: No CDNs (Google Fonts, FontAwesome, etc.), no npm packages, no frameworks.
- **No Backend**: No database, no APIs, no server-side logic.

## 2. Code Standards
- **Modular JS**: Use ES6 modules or a simple functional organization to keep `js/` files focused.
- **Modular CSS**: Avoid one giant stylesheet. Break styles into logical files (e.g., `layout.css`, `components.css`).
- **Concise Commenting**: Every function must have a brief description of its purpose.
- **Naming Conventions**: Use clear, descriptive names for variables and functions (e.g., `updateExerciseList`, `saveToLocal`).

## 3. UI/UX Principles
- **Mobile-First**: Design for small screens first, then scale up.
- **Field Manual Aesthetic**: Use high contrast, clear typography, and a structured layout. Avoid "flashy" or distracting animations.
- **Touch-Friendly**: Buttons and interactive elements must be large enough for touch input.

## 4. Data Handling
- **localStorage Only**: All user data must be stored locally in the browser.
- **JSON for Data**: Store exercise and event information in JSON files within `src/data/`.
- **Privacy**: Never collect or transmit user data.

## 5. Workflow
- **Structure First**: Ensure the HTML structure and data schema are solid before adding complex UI logic.
- **Surgical Updates**: Make targeted changes. Don't refactor unrelated code.
- **Validation**: Test changes on both desktop and simulated mobile views.
