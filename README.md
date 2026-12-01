# ShelfScopes

CSV explorer that runs entirely in the browser. Drop in a `.csv`, build column
filters, search, sort, and page through the results — nothing is uploaded or
persisted; everything lives in the tab.

**Live:** [shelfscopes.netlify.app](https://shelfscopes.netlify.app/)

## Tech stack

- React 18 + Vite 6
- Tailwind CSS, with shadcn-style primitives in `src/components/ui`
- Papaparse for CSV parsing
- Vitest + Testing Library for tests

## Getting started

Requires Node 18+.

```sh
npm install
npm run dev
```

Open the URL Vite prints (normally `http://localhost:5173`).

## Scripts

| Command           | What it does                              |
| ------------------ | ------------------------------------------ |
| `npm run dev`     | Dev server with hot reload                 |
| `npm run build`   | Production build, output in `dist/`        |
| `npm run preview` | Serves the production build locally        |
| `npm test`        | Runs the Vitest suite                      |

## Using the app

- Drop a `.csv` file on the card, click **Choose a CSV file**, or click **Try
  the shampoo shelf sample** to load the bundled example.
- **Add filter** builds a `Where <column> <operator> <value>` row; multiple
  filters are combined with AND. Operators adapt to the column's inferred
  type (text / number / date / boolean).
- The search box filters across every column at once.
- Click a column header to sort by it; click again to flip direction.
- Results page at 25 rows at a time, via the footer controls.

## Project structure

```
src/
  lib/            pure functions, no React
    csv.js        CSV parsing + validation (wraps Papaparse)
    dataTypes.js  column type inference, filter operators, compare/sort logic
  hooks/
    useDataset.js all app state: import, filters, search, sort, pagination
  components/
    FileDropzone.jsx    empty-state upload screen
    DatasetSummary.jsx  loaded-file info bar
    StatStrip.jsx       KPI row (records / columns / filtered / active filters)
    FilterBar.jsx       filter rows + global search
    DataTable.jsx       table + pagination footer
    ui/                 shadcn-style primitives (button, input, select, table, card, badge)
  App.jsx          composes the above; no logic of its own
```

Logic lives in `lib/` and `hooks/`, not in components — components only
render props and call callbacks.

## Testing

Vitest + Testing Library. `lib/*.test.js` test the pure functions directly,
`hooks/useDataset.test.js` drives the hook with `renderHook`, and
`App.test.jsx` is a render/interaction smoke test. Run with `npm test`.

## Design system

Palette and type are defined as CSS variables in `src/styles.css` (blue
primary, amber accent) and font family in `tailwind.config.js` (Fira Code /
Fira Sans). Change the look by editing those two files — components consume
the `bg-*`/`text-*` Tailwind tokens, not hardcoded colors.
