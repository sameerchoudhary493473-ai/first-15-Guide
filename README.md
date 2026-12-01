# First 15 Guide

A mobile-first, browser-only prototype for helping new LPU students find their way during their first 15 days. It uses plain HTML, CSS and JavaScript and does not need a build step, backend or package installation.

## Run it

Open `index.html` directly in a modern browser, or use VS Code's Live Server extension while developing. Google Fonts are loaded over the internet; the app itself works without them using system fallbacks.

## Screens

- **Home:** current day, 15-part progress strip, daily checklist and quick access to help.
- **Where is it?:** searchable campus places, popular shortcuts, schematic SVG map, directions, landmarks and hours.
- **I'm lost:** quick destinations and a direct route to the Student Help Desk.
- **My first 15 days:** day selector, task checklist and task completion.
- **Who can I ask?:** official campus offices, hours, phone links and task-specific help routes.
- **Task details:** instructions and the official office/contact for an individual checklist item.

Progress (selected day and completed tasks) is saved in this browser using `localStorage`.

## Edit the sample data

Update `js/data.js` to change the places, quick-search shortcuts, tasks or official office contacts. Place IDs in `tasks.placeId` and `shortcuts` must match a place `id`. The schematic map labels and building shapes are in `js/map.js`; update its building definitions when you add a new mapped place. Styling and responsive breakpoints are in `css/styles.css`.