# Agree on the Bootstrap removal checks

Type: grilling
Status: open
Blocked by: 03 and roadmap milestones 2–4

## Migration context

Milestone 5 removes the old styles after verification of the new app layout and all migrated feature views.
Include `src/fb/app/`, `src/fb/features/`, the common root directories, and remaining legacy paths in the audit.
See the [migration roadmap](../../../ROADMAP.md).

The stylesheets have two entry points.

- The content delivery network (CDN) link in `index.html`
- The import in `src/main.jsx`

The package manifest lists `bootstrap` and `react-bootstrap`.

## Open questions

What evidence is sufficient for Bootstrap removal?
How should the app correct changes that occur after removal of global styles?
Does MUI `CssBaseline` supply the necessary defaults?
Does the shell need explicit styles for the affected elements?

## Scope of the checks

Use the [MUI storefront layout](02-mui-shell.md) to specify the checks.
Include these steps in the procedure.

1. Examine the source files for Bootstrap imports and utility classes.
2. Disable the two stylesheets for the visual comparison.
3. Compare the views.
4. Examine keyboard navigation and routes in the production build.
5. Update the lockfile to include the removal of the two packages.
6. Make sure that the final lint and build commands pass.

Evidence: [HTML stylesheet](../../../index.html#L6), [entry point import](../../../src/main.jsx#L1), and [dependencies](../../../package.json#L12).
