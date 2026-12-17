# Lisajo – Rent Ledger

Tenant ledger with house rent plus water and trash-collection bills, receipts,
balances and reminders (due on the 10th).

## Run

```
npm install
npm run dev
```

## Status

MVP front end only (React + Vite). Data is in memory; SMS sending is simulated.

## Download & install

Lisajo ships as an installable PWA: one release works on Ubuntu/laptop (Chrome or
Edge) and phones (Android Chrome, iOS Safari). Ready-to-serve archives live in
[`release/`](release/); run `npm run release` to rebuild them. See
[`release/INSTALL.md`](release/INSTALL.md) for step-by-step install instructions.

## Project structure

Feature-first layout: shared UI and domain logic live at the top level, while
each screen and its private components live together under `features/`.

```
src/
├── main.jsx                 # entry point
├── App.jsx                  # wires up the state providers around the shell
├── index.css                # global styles / design tokens
│
├── app/
│   └── AppShell.jsx         # layout shell + active-view routing
│
├── components/              # reusable, presentational UI
│   ├── layout/
│   │   ├── Sidebar.jsx
│   │   └── Topbar.jsx
│   └── ui/                  # design system (Button, Card, Modal, Pill…)
│       └── index.js         # barrel export
│
├── features/                # one folder per screen
│   ├── dashboard/
│   ├── status/
│   ├── payments/
│   ├── tenants/
│   └── messages/
│
├── context/                 # app-wide state
│   ├── LedgerContext.jsx    # tenants, payments, derived totals
│   ├── MessagesContext.jsx  # message outbox + log
│   └── NavigationContext.jsx# active tab
│
├── lib/                     # pure logic, no React
│   ├── constants.js         # rent table, months, nav items
│   ├── format.js            # currency / date formatting
│   ├── ledger.js            # rent, arrears, overdue calculations
│   └── messages.js          # SMS / WhatsApp templates
│
└── data/
    └── seed.js              # demo tenants
```

Imports use the `@/` alias for `src/` (configured in `vite.config.js`).

## Conventions

- **`components/ui`** – dumb, reusable, no domain knowledge.
- **`features/*`** – a screen plus the components only it uses.
- **`lib`** – pure functions; the single source of truth for calculations.
- **`context`** – cross-cutting state; views read it through hooks
  (`useLedger`, `useMessages`, `useNavigation`).

## Next

Backend REST API + database, SMS provider (e.g. Africa's Talking), scheduled
reminders on the 10th.
