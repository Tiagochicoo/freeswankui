# FreeSwankUI

Polished pages and components for [shadcn/ui](https://ui.shadcn.com). MIT licensed, light and dark, and no paid tier.

<picture><source media="(prefers-color-scheme: dark)" srcset="docs/finance-overview-dark.png"><img src="docs/finance-overview-light.png" alt="Finance Overview" width="100%"></picture>

**[Website](https://tiagochicoo.github.io/freeswankui/)** · **[Browse the library](https://tiagochicoo.github.io/freeswankui/#/components)**

## Browse

Every item has a live preview, its code and an install command on the website.

| Light | Dark |
| --- | --- |
| ![The library page, light](docs/library-light.png) | ![The library page, dark](docs/library-dark.png) |
| ![A component page, light](docs/item-light.png) | ![A component page, dark](docs/item-dark.png) |

## Install

You need a React project with Tailwind CSS v4 and shadcn/ui. If you don't have shadcn/ui yet, run `npx shadcn@latest init` first.

Then add what you want:

```bash
npx shadcn@latest add Tiagochicoo/freeswankui/finance-overview
```

A page brings the components it uses. The code lands in `components/swank`, and it is yours to change.

```tsx
import { FinanceOverview } from "@/components/swank/pages/finance-overview"

export default function Page() {
  return <FinanceOverview />
}
```

To see everything you can add, run `npx shadcn@latest list Tiagochicoo/freeswankui`.

## Make it yours

Pick colors, corners and fonts in the **[theme studio](https://tiagochicoo.github.io/freeswankui/#/studio)** and watch real pages change with them. It checks that text stays readable, and gives you one command that sets up light and dark in your project.

| Light | Dark |
| --- | --- |
| ![The theme studio, light](docs/studio-light.png) | ![The theme studio, dark](docs/studio-dark.png) |

There are ten themes to start from, and each one installs by name:

```bash
npx shadcn@latest add --yes Tiagochicoo/freeswankui/theme-clay
```

## Starter app

A whole product that already works together: landing page, pricing, sign-in, setup steps, dashboard, projects, team, settings, checkout and invoices. **[Click through it](https://tiagochicoo.github.io/freeswankui/#/live/saas-starter)** or **[read how it works](https://tiagochicoo.github.io/freeswankui/#/starters/saas-starter)**.

| Light | Dark |
| --- | --- |
| ![The starter app, light](docs/saas-starter-light.png) | ![The starter app, dark](docs/saas-starter-dark.png) |

In a new project with shadcn/ui, pick the one for your framework:

```bash
npx shadcn@latest add Tiagochicoo/freeswankui/saas-starter-next
npx shadcn@latest add Tiagochicoo/freeswankui/saas-starter-vite
```

It is a front end with sample data. The sample sign-in is not real security, and no payment is made. You connect your own in `lib/saas/auth.ts` and `lib/saas/api.ts`.

## Pages

### Finance Overview

A bookkeeping dashboard with cash figures, a cash flow chart, transactions, month close and an assistant panel.

| Light | Dark |
| --- | --- |
| ![Finance Overview, light](docs/finance-overview-light.png) | ![Finance Overview, dark](docs/finance-overview-dark.png) |

```bash
npx shadcn@latest add Tiagochicoo/freeswankui/finance-overview
```

### Audit Log

Searchable activity history with filters, sorting, selection, paging and CSV export.

| Light | Dark |
| --- | --- |
| ![Audit Log, light](docs/audit-log-light.png) | ![Audit Log, dark](docs/audit-log-dark.png) |

```bash
npx shadcn@latest add Tiagochicoo/freeswankui/audit-log
```

### AI Agent Chat

Talk to an assistant, see each step it takes, and answer its questions along the way.

| Light | Dark |
| --- | --- |
| ![AI Agent Chat, light](docs/agent-chat-light.png) | ![AI Agent Chat, dark](docs/agent-chat-dark.png) |

```bash
npx shadcn@latest add Tiagochicoo/freeswankui/agent-chat
```

## Components

### App Shell

Sidebar with sections and nested items, top bar, optional right panel, and a drawer on small screens.

| Light | Dark |
| --- | --- |
| ![App Shell, light](docs/app-shell-light.png) | ![App Shell, dark](docs/app-shell-dark.png) |

### Data Table

Sorting, selection and paging for any row type.

| Light | Dark |
| --- | --- |
| ![Data Table, light](docs/data-table-light.png) | ![Data Table, dark](docs/data-table-dark.png) |

### Bar Chart

Paired bars with tooltips and no chart library.

| Light | Dark |
| --- | --- |
| ![Bar Chart, light](docs/bar-chart-light.png) | ![Bar Chart, dark](docs/bar-chart-dark.png) |

### Stat Card

A figure with its change and a sparkline, alone or in a group.

| Light | Dark |
| --- | --- |
| ![Stat Card, light](docs/stat-card-light.png) | ![Stat Card, dark](docs/stat-card-dark.png) |

### Agent Steps

An agent's work log, with running and finished steps and its sources.

| Light | Dark |
| --- | --- |
| ![Agent Steps, light](docs/agent-steps-light.png) | ![Agent Steps, dark](docs/agent-steps-dark.png) |

### Agent Question

A question from an agent with numbered options, answered by click, number key or in your own words.

| Light | Dark |
| --- | --- |
| ![Agent Question, light](docs/agent-question-light.png) | ![Agent Question, dark](docs/agent-question-dark.png) |

### Prompt Composer

A message box that grows, with tools and a send or stop button.

| Light | Dark |
| --- | --- |
| ![Prompt Composer, light](docs/prompt-composer-light.png) | ![Prompt Composer, dark](docs/prompt-composer-dark.png) |

### Badge

A status in six tones, tinted or outlined, with an optional dot, live pulse or icon.

| Light | Dark |
| --- | --- |
| ![Badge, light](docs/badge-light.png) | ![Badge, dark](docs/badge-dark.png) |

### All components

| Name | What it is |
| --- | --- |
| `app-shell` | Sidebar with sections and nested items, top bar, optional right panel, and a drawer on small screens. |
| `data-table` | Sorting, selection and paging for any row type. |
| `bar-chart` | Paired bars with tooltips and no chart library. |
| `stat-card` | A figure with its change and a sparkline, alone or in a group. |
| `sparkline` | A tiny trend line. |
| `tick-progress` | A progress bar made of fine ticks. |
| `panel` | A hairline card with a header and an action. |
| `agent-steps` | An agent's work log, with running and finished steps and its sources. |
| `agent-question` | A question from an agent with numbered options, answered by click, number key or in your own words. |
| `chat-message` | User and assistant messages with a copy button. |
| `prompt-composer` | A message box that grows, with tools and a send or stop button. |
| `menu-select` | A compact dropdown select with full keyboard support. |
| `segmented-control` | A small switch between a few options. |
| `badge` | A status in six tones, tinted or outlined, with an optional dot, live pulse or icon. |
| `avatar` | A photo or initials, alone or stacked. |
| `button` | Four variants and four sizes. |
| `theme-toggle` | Switches between light and dark. |

Add any of them with `npx shadcn@latest add Tiagochicoo/freeswankui/<name>`.

## Themes

Components use the standard shadcn/ui color tokens, so they follow your theme. Dark mode works through the `dark` class on `<html>`, which is the shadcn/ui default. Highlights use `--brand-50` to `--brand-950`, which the install command adds to your CSS file and sets to Tailwind's blue. Status colors come from Tailwind.

## Good to know

- `lucide-react` is the only package the components add. Charts are plain HTML and SVG.
- Pages ship with sample data, and the chat replies are simulated. Replace them with your own data and model.
- Menus, tabs and tables work with the keyboard.

## Contribute

New pages and components are welcome. [CONTRIBUTING.md](CONTRIBUTING.md) explains how to add one.

## License

[MIT](LICENSE). Use it in anything, including paid work.
