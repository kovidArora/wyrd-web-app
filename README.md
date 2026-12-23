# Studio

A small work tracker for a production studio. All names and data are made up.

## Run
    python3 -m http.server 8000
Open http://localhost:8000. No install or build step.

## Structure
- `data/studio.json`: sample data. `today` and the next call are fixed here.
- `system.css`, `js/ui.js`: the design system. `design.html` shows it.
- `js/model.js`: gives tasks, invoices, candidates and deals one "waiting on" shape.
- `js/home.js`, `js/client.js`, `js/lists.js`: the screens.
- `app.css`: the app frame and navigation only.

## How the five parts fit
Every record belongs to a client. Tasks and hiring also point to a project.

## AI use
Built with Claude. Edit this note to describe your own part.
