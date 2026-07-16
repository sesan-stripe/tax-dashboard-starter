# Tax Dashboard Starter

A starter template for building tax-focused dashboard experiences with Claude Code. Built with React 19, Vite 7, and Tailwind CSS 4.

## Overview

**What this is.** A Stripe-style dashboard shell, pre-loaded with a Tax prototype and a shared component library, meant as a launch pad for building and demoing tax-focused UI. It's a GitHub **template** — your team creates their own repo from it and builds independently, while still pulling shared component updates over time.

**How it works.** Three ideas hold it together:

- **Prototypes** — each experiment lives in `src/prototypes/<id>/` with its own pages, sidebar, and routes. The homepage `/` lists them; each is served at `/<id>`. Add one with `npm run create-prototype`.
- **Shared components** — everything in `src/sail/` (plus `src/icons/`, `src/docs/`) is a reusable Stripe-styled component library shared across all prototypes. You build pages by composing these, not reinventing them.
- **Upstream sync** — this repo pulls shared components from `sail-dashboard-starter`, and your team's repos pull from this one, forming a chain. `npm run sync-upstream` brings down the latest shared code without touching your own prototypes or branding. See [Syncing from Upstream](#using-this-as-your-own-starter-syncing-from-upstream).

```
sail-dashboard-starter  →  tax-dashboard-starter  →  your team's repo
   (shared components)       (this repo, + Tax)        (your prototypes)
```

**What it contains.** A Tax dashboard prototype (Overview + filterable Locations table), the `sail` component library (Button, Badge, Dialog, Table, Chip, charts, and more), a Stripe dashboard shell (sidebar, header, sandbox + dark mode), typography and color-token systems wired for dark mode, and scaffolding to spin up new prototypes. Full breakdown in [What's Included](#whats-included) and [Project Structure](#project-structure).

## Quick Start

Requires Node.js 20+. Install via `nvm install 20` if needed.

```bash
npm install
npm run dev
```

Visit `http://localhost:5173` to see the Tax dashboard.

## What's Included

- **Tax page** with Overview and Locations tabs
- **Filterable locations table** — filter cards dynamically change columns per status (All locations, Needs attention, Collecting and filing, Not collecting)
- **Key metrics** chart with tax collection data
- **Stripe Dashboard shell** — sidebar, header, sandbox mode, dark mode
- **Component library** — Button, Badge, Dialog, Table, Chip, and more
- **Multi-prototype support** — create independent prototypes within one repo

## Getting Started with Claude Code

1. Open Claude Code in your project folder
2. Use Figma screenshots or URLs to guide implementation
3. Reference existing components by name (e.g. "use the Badge component with variant success")
4. Iterate with specific feedback ("make the table headers smaller", "add a new column")

See the [full getting started guide](https://docs.google.com/document/d/1OQifojXJOvgYn2q7ccpahrqkuoYBd5gP76M6uwmDvxI) for detailed instructions.

## Prototypes

This template supports multiple independent prototypes, each with its own pages, sidebar, data, and control panel.

- The homepage `/` shows a table of all prototypes. Each prototype is accessed by its id: `/prototype1`.
- Create a new prototype by running `npm run create-prototype` in terminal. Available templates: `dashboard-shell`, `empty`, and `stripe-docs`.
- Each prototype lives in `src/prototypes/[id]/`. Edit `src/prototypes/config.json` to update names, descriptions, or status.
- Components in `src/sail/` are shared across all prototypes.
- To delete a prototype, remove its folder from `src/prototypes/` and its entry from `config.json`.

## Using This as Your Own Starter (Syncing from Upstream)

This repo is a **GitHub template**. Your team can create their own independent repo from it and still pull in shared component updates over time. Updates flow down a chain:

```
sail-dashboard-starter  →  tax-dashboard-starter  →  your team's repo
   (shared components)       (this repo, + Tax)        (your prototypes)
```

Each level keeps its own prototypes and branding, and selectively pulls **shared code** from the level above via `npm run sync-upstream`.

### Create your own repo from this template

1. On GitHub, open this repo and click **"Use this template" → Create a new repository**. You get a clean repo with no shared history.
2. Clone it and point `upstream` at this repo:

   ```bash
   git clone https://github.com/<you>/<your-new-repo>.git
   cd <your-new-repo>
   git remote add upstream https://github.com/sesan-stripe/tax-dashboard-starter.git
   git fetch upstream
   ```

That's the only wiring needed — the inherited `sync-upstream` script uses whatever `upstream` points to.

### Pull the latest shared components

```bash
npm run sync-upstream   # fetch upstream + check out shared dirs, then review the diff
npm run build           # verify it still compiles
git commit -am "Sync shared components from upstream"
```

`sync-upstream` only touches **shared** directories, leaving your prototypes and branding alone:

| Pulled from upstream ✅ | Kept as yours 🔒 |
|---|---|
| `src/sail/` (components) | `src/prototypes/` (your pages) |
| `src/docs/` | `src/prototypes/config.json` |
| `src/icons/` | `README.md` / branding |
| `scripts/templates/` | `src/index.css` (review by hand — has shared tokens + your tweaks) |

To change what gets pulled, edit the paths in the `sync-upstream` script in `package.json` (e.g. add `src/prototypes/prototype1` if you want to inherit the Tax prototype as a starting point).

Notes: `sync-upstream` adds and updates files but does **not** delete files removed upstream, and it collapses upstream history into a single local commit. Both are fine for a starter repo.

### Point your agent at this

Paste this to Claude Code in your new repo to have it set everything up:

> This repo was created from the `tax-dashboard-starter` GitHub template. Set it up to pull shared component updates from it: add `https://github.com/sesan-stripe/tax-dashboard-starter.git` as a git remote named `upstream`, fetch it, confirm `npm run sync-upstream` is present in package.json (it should be inherited), then run it, verify with `npm run build`, and commit. Don't touch anything in `src/prototypes/` or the branding. Read the "Syncing from Upstream" section of the README first.

## Project Structure

```
src/
├── App.jsx                      # Root shell: routes to prototypes, shows prototype list at /
├── prototypes/
│   ├── config.json              # All prototype metadata (name, description, status)
│   ├── index.js                 # Auto-discovery registry using import.meta.glob
│   └── prototype1/              # Tax Dashboard prototype
│       ├── App.jsx              # Layout + routes + state
│       ├── SidebarNav.jsx       # Sidebar navigation (Tax as top-level item)
│       ├── HeaderNav.jsx        # Header action buttons
│       └── pages/
│           └── Tax.jsx          # Tax page with Overview + Locations tabs
├── sail/                        # Shared component library
│   ├── Sidebar.jsx              # Sidebar shell, NavItem, SubNavItem, ExpandableNavItem
│   ├── Header.jsx               # Header, SandboxBanner
│   ├── Badge.jsx                # Status badges (default/success/warning/danger/info)
│   ├── Button.jsx               # Buttons (primary/secondary/danger, sm/md/lg)
│   ├── Dialog.jsx               # Modal dialogs (small/medium/large/xlarge/full)
│   ├── Table.jsx                # Data tables with sorting and row clicks
│   ├── Tabs.jsx                 # Tabbed interfaces
│   ├── Chip.jsx                 # Filter chip with dropdown toggle
│   ├── Input.jsx                # Input, Select, Textarea, Checkbox, Radio
│   ├── SelectDropdown.jsx       # Unified dropdown (single/multi, searchable)
│   ├── Switch.jsx               # Toggle switches
│   ├── Tooltip.jsx              # Hover tooltips
│   └── Workbench.jsx            # Developer tools panel (bottom bar)
├── icons/
│   └── SailIcons.jsx            # SVG icon system
├── docs/                        # Shared docs components (stripe-docs template)
├── contexts/
│   └── BasePath.jsx             # BasePathContext + useBasePath hook
├── main.jsx                     # Entry point
└── index.css                    # Tailwind theme, color tokens, typography utilities
```

## Typography

Use the custom `@utility` text styles defined in `src/index.css` instead of default Tailwind classes like `text-sm` or `text-base`.

| Category | Utilities |
|----------|-----------|
| Display | `text-display-xlarge`, `-large`, `-medium`, `-small` (+ `-subdued` variants) |
| Heading | `text-heading-xlarge`, `-large`, `-medium`, `-small`, `-xsmall` (+ `-subdued` variants) |
| Body | `text-body-large`, `-medium`, `-small` (+ `-emphasized` variants) |
| Label | `text-label-large`, `-medium`, `-small` (+ `-emphasized` variants) |

## Color Tokens

All colors are defined as CSS custom properties in `src/index.css` with automatic dark mode overrides.

| Token | Usage |
|-------|-------|
| `bg-surface` | Page background |
| `bg-offset` | Offset sections, hover states |
| `text-default` | Primary text |
| `text-subdued` | Secondary text |
| `text-brand` | Brand purple text |
| `border-border` | Standard borders |

## Scripts

```bash
npm run dev              # Start development server at localhost:5173
npm run build            # Production build to dist/
npm run preview          # Preview production build
npm run lint             # Run ESLint
npm run create-prototype # Scaffold a new prototype
npm run sync-upstream    # Pull shared components from the upstream repo (see "Syncing from Upstream")
```
