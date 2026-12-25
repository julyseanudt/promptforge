# PromptForge — AI Prompt Builder

A tiny single-file web app that turns a rough idea into a structured,
ready-to-paste prompt for ChatGPT / Codex. Most people get weak AI output
because their prompt is a vague one-liner; PromptForge fixes that by
walking you through goal, context, role, format, audience, tone and
constraints, then assembling a clean Markdown prompt live as you type.

## Features
- **5 one-click presets** — Codex build, Debug, Writing, Data, Learn
- **Live preview** — the prompt rebuilds on every keystroke, with
  character / word counts
- **Quality checklist** — toggle clarifying questions, plan-first,
  examples, edge cases, verification steps, no-fluff
- **Copy / Download** — one-click clipboard copy (with a select-text
  fallback) or download as `promptforge-prompt.md`
- **Saved prompts** — keep up to 20 prompt setups in `localStorage`,
  reload or delete them anytime
- **Zero dependencies** — one HTML file, works offline, mobile-friendly,
  dark UI

## Run
Open `index.html` in any browser, or serve the folder with any static
host (e.g. GitHub Pages: Settings → Pages → deploy from `main`).

## Built with
Built during the GeeksforGeeks × OpenAI "Build with Codex" workshop
(24 Dec 2026). Codex helped scaffold the page structure, wire up the
prompt-template logic and preset system, implement the clipboard /
download / localStorage features, and polish the responsive dark UI.
