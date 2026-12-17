# Work tracker · Module 1

Use Node.js 22.12+ and run `npm ci`, then `npm run dev`. Open the local URL printed by Vite. Run `npm run build` to build for production.

The original brief is in ASSIGNMENT.md. Its Python command applies only to the original non-React starter.

This module recreates the original screen. The sidebar links are still placeholders. The redesign and filters come later.

Read main.jsx first, then App.jsx. Vite imports the supplied JSON when building the app. App creates the list of clients and renders a WorkRow for each item. WorkRow compares the due date with the supplied today value and skips completed work when marking overdue dates.
