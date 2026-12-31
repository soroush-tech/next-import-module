# Turbopack: `next build` hangs when a loader runs inside `this.importModule()`

- `loaders/outer.cjs` runs for each `*.outer` file and calls `this.importModule()` for a module.
- That module imports a `*.data` file, for which `loaders/inner.cjs` runs.

`generate.mjs` writes the files. `COUNT` is the number of `*.outer` files (100 by default).

## Reproduce (Linux)

```bash
npm install
npm run build           # hangs at "Creating an optimized production build ..."
INNER=0 npm run build   # the control: no loader inside importModule(), it passes
```

With fewer cores, fewer files are enough:

```bash
COUNT=4 taskset -c 0-3 npm run build   # hangs
COUNT=2 taskset -c 0-3 npm run build   # passes
```

On Windows `importModule` fails for another reason: https://github.com/vercel/next.js/issues/103741
