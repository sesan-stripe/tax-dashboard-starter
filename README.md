# Tax Dashboard Starter

A starter template for building tax-focused dashboard experiences with Claude Code. Built with React 19, Vite 7, and Tailwind CSS 4.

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
```
