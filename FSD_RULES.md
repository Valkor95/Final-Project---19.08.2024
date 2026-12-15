# Feature-Sliced Design Rules for Complex React Apps

This reference explains the supplied `fsd.md` and proposes rules for a larger React application. The storefront examples illustrate the boundaries. The current project architecture is described in [ROADMAP.md](ROADMAP.md).

## 1. Assign ownership before creating folders

A **layer** defines a module’s responsibility and where it can depend. A **slice** owns one product concept or behavior. A **segment** organizes a slice by purpose, such as `ui`, `model`, `api`, `lib`, or `config`. Add layers and segments when they have code to own. Keep code used by a single screen in that screen’s page slice until reuse or a distinct responsibility justifies extraction. [FSD layers](https://feature-sliced.design/docs/reference/layers) · [Slices and segments](https://feature-sliced.design/docs/reference/slices-segments)

| Layer | Owns | Storefront example |
| --- | --- | --- |
| `app` | Entrypoint, route setup, providers, root store, and global theme | Register reducers and mount the router |
| `pages` | Route screens and their workflow | Checkout page selects cart data and coordinates submission |
| `widgets` | Substantial UI blocks that can be composed independently | Header with cart badge and navigation |
| `features` | User actions that deliver business value, especially when reused | Add a product to the cart |
| `entities` | Business concepts and their reusable data, rules, or presentation | Product card and cart totals |
| `shared` | Business independent UI, infrastructure, and utilities | MUI wrappers, API client, and storage adapter |

Name slices after their ownership, such as `product` or `add-to-cart`. Within a slice, place rendering in `ui`, state and business rules in `model`, requests and response mapping in `api`, supporting functions in `lib`, and settings in `config`. `app` and `shared` contain segments directly. [Slices and segments](https://feature-sliced.design/docs/reference/slices-segments)

## 2. Make dependencies flow in one direction

```text
app → pages → widgets → features → entities → shared
```

- Import from any lower layer through its public API. For example, `pages/checkout` can use `entities/cart` directly. Within a slice, use relative imports to its internal modules. [FSD import rule](https://feature-sliced.design/docs/reference/layers#import-rule-on-layers)
- Compose sibling slices in a higher layer. The supplied file permits `widgets` and `features` to call each other and permits imports between sibling slices through barrels. Those are local exceptions. For this guide, widgets may depend on features in one direction, and sibling slices stay independent by default. A public entry point controls which symbols are visible. Layer rules still determine whether a consumer may import them. [FSD import rule](https://feature-sliced.design/docs/reference/layers#import-rule-on-layers) · [Public APIs](https://feature-sliced.design/docs/reference/public-api)
- When two entities have an unavoidable relationship, use a minimal consumer-specific `@x` entry point, such as `entities/product/@x/cart`. Prefer passing the data through a page or feature when that layer owns the interaction. [Entity cross imports](https://feature-sliced.design/docs/reference/public-api#public-api-for-cross-imports)
- Use `index.js` at public boundaries and export explicit names. For example, export `ProductCard` and a product query hook from `entities/product/index.js`. Within the product slice, import the defining module directly. This keeps internal paths private and avoids a module importing itself through its own public entry point. [Public APIs](https://feature-sliced.design/docs/reference/public-api)

## 3. Separate views, business rules, and side effects

- **Views** render data, expose user events through callbacks, and manage transient UI state such as whether a menu is open. A product card can receive `product` and an action slot. A page or widget supplies the add-to-cart action.
- **Models** own domain rules and state transitions. Keep cart totals in a pure selector or function. Use hooks to connect those rules to Redux, queries, and form state. Call hooks at the top level of components or custom hooks so changes to a list cannot change the number or order of hook calls.
- **API and persistence** belong behind adapters. Put the base API client in `shared/api` and endpoint logic in the slice that owns the operation. Keep writes to local storage in a persistence adapter called from middleware or a store listener. Reducers compute state transitions.
- **Store composition** belongs in `app/store`. Register reducer and middleware exports from their owning slices. Lower layers use React Redux hooks and their own selectors or actions. The source file places the assembled store in `shared/config`. In this guide, Shared provides only generic store infrastructure so it can stay independent of business slices it would otherwise need to import.

For example, a checkout page reads cart lines and totals from `entities/cart`, supplies those values to a form, and passes a submit callback backed by the checkout API. The form renders fields, validation feedback, and request status. If checkout is the sole consumer of submission logic, that logic can stay in `pages/checkout`.

## 4. Define React and MUI conventions explicitly

These are implementation conventions for a React and MUI team. FSD’s architecture rules apply independently of these choices.

- Use PascalCase for component files (`ProductCard.jsx`) and kebab-case for slice directories (`add-to-cart/`). A project can adopt the source file’s suffixes where they help navigation, such as `useCart.hooks.js`, `cart.slice.js`, and `cart.constants.js`. Keep file-local constants near their use. Export constants through the owning slice when multiple consumers need them. Group related values under a namespace when they form one public contract.
- Give each exported component a clearly named file. Adopt one export convention in the project. For example, a component may default export from its file and be re-exported by name from the slice. Use `memo` and `useCallback` when a component or dependency benefits from stable identity. When a wrapper obscures the component name, set `displayName` for debugging. In React 18, `memo(forwardRef(...))` is the pattern when a component needs both wrappers. Arrow functions and where props are destructured are code style choices.
- Use MUI components for layout and controls. Preserve semantic elements through the `component` prop where appropriate, such as `Box` with `component="main"` and `Typography` with `component="h1"`. Use `Button`, `TextField`, and `Select` for ordinary controls. Use `Table` for a simple table and consider `DataGrid` when a grid needs richer interactions and the project has the dependency.
- Use the MUI theme for shared colors, spacing, and breakpoints. Put component overrides in `sx` and extract a named style function when the styles are substantial. If a component accepts incoming `sx`, preserve function, object, and array forms by flattening the incoming array one level. The source file’s style function naming, `MuiSx` annotation, and `rem` requirement are design system conventions. Keep those and import ordering in the project’s style and formatter configuration where applicable.

## 5. Migrate and verify one flow at a time

For a legacy app, start at a route boundary and move the code that supports one working flow. The source file’s `src/[fsd]/` directory is one possible migration root. Where the new flow still needs legacy code, expose only the required behavior through a temporary adapter. Track the adapter and retire it when its callers migrate. Preserve routes, persisted data, and API contracts during each move.

- Review imports for upward dependencies, private paths, and cycles. If the project uses import boundary linting, encode the same layer order and document any temporary migration exceptions beside the configuration.
- When the project uses Vitest and React Testing Library, colocate `*.test.js` or `*.test.jsx` in the owning slice’s `__tests__/` directory. Test calculations and reducers directly. Test UI through accessible roles and names, and use `data-testid` for elements without a stable semantic query.
- Before declaring a flow migrated, verify its success, empty, loading, and failure states where relevant. Check the boundary as well as the UI. In checkout, for example, a failed request should leave the cart available for retry.
