# DEVELOPMENT RULES

## Stack Rules
- Use only HTML, CSS, and vanilla JavaScript.
- Do not add frameworks, libraries, or package managers.
- Do not add backend components, APIs, or authentication systems.
- Do not introduce build tools, TypeScript, or Docker.

## Scope Rules
- Preserve existing functionality during refactors.
- Do not redesign UI unless explicitly requested.
- Keep changes focused and minimal to the requested task.

## File Organization Rules
- Main entry file: `index.html`
- Styles: `src/css/styles.css`
- Scripts: `src/js/app.js`
- Static data: `src/data/*.json`
- Static media: `src/assets/`

## Data Rules
- Use local JSON for reference datasets.
- Use browser `localStorage` only for local tracking state.
- Do not transmit user data.
