# AGENTS.md

## Project
PromptForge — single-file AI prompt builder (index.html, vanilla JS, no build step).

## Guidelines
- Keep everything in one HTML file; no frameworks or external dependencies.
- UI text in English; dark theme; mobile responsive.
- Prompt template logic lives in the build() function; presets in PRESETS.
- Test changes by opening index.html and running tests/promptforge.test.js with Node.
