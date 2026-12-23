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
 - planned out how i wanted the website to look
 - told claude the data i want for the website, and how i want it to be structured
 - commanded it to build step by step and give me the website for review at each step
 - saved locally , reviewed and told claude the next steps
 - finally pushed the main product to git