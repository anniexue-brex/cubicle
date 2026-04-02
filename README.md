# Cubicle

UI gallery starter built with Next.js, shadcn/ui, Tailwind CSS, and lucide-react.

## Getting started

```bash
bun install
bun run dev
```

Open [http://localhost:3001](http://localhost:3001).

## Stack

- **Next.js 16** with Turbopack
- **shadcn/ui** components (button, card, badge, table, input, checkbox, separator, skeleton)
- **Tailwind CSS** with custom theme tokens
- **lucide-react** icons
- **Bun** package manager

## Structure

```
apps/cubicle/         Next.js app
  src/
    app/              Pages (Dashboard, Table, Atlas, Components, Themes)
    components/       Sidebar, header, main menu
    components/ui/    shadcn components with custom styling
    lib/utils.ts      cn() utility
    styles/           Global CSS overrides
packages/
  ui/                 Theme tokens (globals.css, tailwind.config)
  tsconfig/           Shared TypeScript configs
  utils/              Shared utilities
  plans/              Shared constants
```


https://github.com/user-attachments/assets/de127f97-dc2d-404d-b1a3-f1e049f5da67

