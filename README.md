# Workspace

A React work list for a production team. The original brief is in ASSIGNMENT.md. Its Python setup only applies to the original starter.

## Run locally

Use Node 22.12+ with npm. In the project folder run `npm ci`, then `npm run dev`. Open the address Vite prints.

## How it works

- main.jsx renders App and loads styles.css.
- App.jsx imports both JSON files. The date comes from work-items.json, so the results stay consistent on any computer.
- App stores the selected card, filters, sort option, dataset and theme with useState. It filters a fresh array, sorts it and uses map to display one WorkRow per task.
- WorkRow shows the task details and calculates how many days late an unfinished task is. Hover over initials for full names. On small screens names appear directly.
- The cards count the current production stage. The results line counts matches after filters. An item can be both blocked and overdue.
- The theme is saved locally. The dataset selector switches between 50 original items, zero items and 250 items. The larger set repeats the original data five times with unique ID suffixes for the copies.

## Check the dashboard

Normal should show 10 overdue, 5 due today and 4 blocked. Select a card and combine it with a client or status. Try searching for Riya Menon, then a nonexistent ID. Clear filters to reset. Try both themes at phone width and switch datasets.

## Publish

The ZIP includes the latest dist folder. Run `npm run build` and check with `npm run preview`. For Netlify use the build command `npm run build` and publish directory `dist`, or upload the built dist folder. The source archive includes a local Git repository. Run `git log --oneline` to see the commits. No remote is configured.
