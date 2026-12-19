# Agree on the Bootstrap removal checks

Type: grilling
Status: open
Blocked by: 02, 03 and roadmap milestones 2–4

## Migration context

Milestone 5 removes the old styles after the new app layout and all migrated feature views have been verified. Audit the final `src/fb/app/`, `src/fb/features/` and common root directories as well as any remaining legacy paths. See the [migration roadmap](../../../ROADMAP.md).

## Question

What evidence is sufficient to remove Bootstrap and handle any changes from its global styles? There are two stylesheet entry points: the CDN link in `index.html` and the import in `src/main.jsx`. The package manifest also declares `bootstrap` and `react-bootstrap`.

Use [Choose the MUI layout for the storefront](02-mui-shell.md) to scope the checks. Define a source audit for Bootstrap imports and utility classes, a visual comparison with both stylesheets disabled, and a keyboard and route check through the production build. Decide whether MUI `CssBaseline` provides the needed defaults or the shell needs explicit styles for affected elements. Include updating the lockfile with both package removals and confirming the final lint and build pass.

Evidence: [HTML stylesheet](../../../index.html#L6), [entry point import](../../../src/main.jsx#L1), and [dependencies](../../../package.json#L12).
