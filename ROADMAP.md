# Bulletproof React storefront migration roadmap

**Status:** Milestone 1 complete. The [MUI shell](src/fb/app/layout/StorefrontLayout.jsx) is in place. Catalog migration is next.

The app adapts the category links and route views from `src/componets/` and registers the FakeStore API and cart reducer from `src/store/`. Move those dependencies into their owning modules in milestones 2–4. Bootstrap stylesheets and packages remain until the milestone 5 audit.

Migrate the storefront by capability using the [Bulletproof React architecture rules](BULLETPROOF_REACT_RULES.md). Keep the established JavaScript, React Router, Redux Toolkit, RTK Query, MUI and Formik/Yup stack. Preserve the shopping flows, existing URLs, saved cart and integration contracts. Complete the MUI migration and reliability fixes as part of the same staged work.

## Target structure

```text
src/
  main.jsx
  fb/
    app/
      App.jsx
      AppProvider.jsx
      AppRoutes.jsx
      store.js
      layout/
      routes/
      hooks/
    assets/
      logo.png
    components/             # as common UI is extracted
    config/
      api.js
      routes.js
    features/
      catalog/
        api/
        components/
      cart/
        components/
        stores/
        utils/
      checkout/
        api/
        components/
        hooks/
        utils/
    lib/
      fakeStoreApi.js
      theme.js
```

Paths such as `app/`, `features/`, `config/` and `lib/` in the milestones are relative to `src/fb/`. This is the target structure, with common folders and feature-specific subfolders created as their code is introduced. See [feature expansion](MODULE_EXPANSION_PLAN.md) for future capabilities. The app composes independent features, which can depend on common root modules. Imports use defining files directly.

## Migration milestones

Apply the [component conventions](BULLETPROOF_REACT_RULES.md#5-react-mui-and-naming-conventions) throughout the remaining migration. Destructure component props at the beginning of the function body and move MUI `sx` definitions into named style functions below their components.

### 1. Baseline and app shell

Storefront baseline (2026-12-22, `41f8963`)

- `npm run build` passes. Vite reports a 533.49 kB minified JavaScript chunk (171.51 kB gzip), above its 500 kB warning threshold.
- `npm run lint` passes with zero errors or warnings, down from 171 errors and 2 warnings on 2026-12-19. Commit `f12ce29` removed the two `useGetProductByIdQuery` calls inside map callbacks in `CheckoutList.jsx` and its child `ProductList.jsx`. Checkout now queries the catalog at the top level.
- All five routes overflow at 390 px and Tab skips Categories at both tested widths.

- [x] Record build, lint, checkout hook history, desktop/mobile screenshots and [keyboard observations](.scratch/mui-migration/issues/01-visual-baseline.md).
- [x] Create the initial directory scaffold in `src/fb/` and remove the empty `src/fsd/` scaffold.
- [x] Mount [AppProvider](src/fb/app/AppProvider.jsx) and the app from `src/main.jsx`. Move route composition, layout, store, route constants, logo and shared styles into `src/fb/`. Configure the MUI theme and align `@/` with `src/` in Vite and `jsconfig.json`.
- [x] Replace the shell layout and Bootstrap controls with MUI. Supply the cart count and category menu through layout props. Keep menu visibility local. See the [layout decision and keyboard checks](.scratch/mui-migration/issues/02-mui-shell.md).

MUI shell verification (2026-12-22)

- Lint and production build pass. The JavaScript chunk is 552.39 kB (177.06 kB gzip), above the 500 kB warning threshold.
- Chromium loaded all five routes with no horizontal page overflow at 320, 390, 768, 1024 and 1440 px. At both baseline widths, each route had one header, navigation, main and footer.
- Verified keyboard access to categories, mobile drawer focus restoration, product addition, cart badge changes (2 → 3 → 2), checkout navigation and focus through the initial form.

### 2. Catalog

- [ ] Move FakeStore base configuration to `config/api.js` and the RTK Query instance to `lib/fakeStoreApi.js`. Move product and category endpoint declarations and hooks to `features/catalog/api/` using endpoint injection. Preserve `fakeStoreApi` registration and caching behavior.
- [ ] Move category navigation, product grid, cards, detail and loading/empty views into `features/catalog/components/`. Wire route parameters and query results through `app/routes/` or catalog-owned hooks. The app supplies cart addition callbacks, using the legacy cart action until milestone 3.
- [ ] Correct the existing Back to menu handler in `CardPage.jsx`, which also adds a product to the cart. Verify that only Add to Cart changes quantity on the detail page.
- [ ] Verify category navigation, direct product links, pricing and loading, empty and error states, and add to cart. Retire the migrated catalog paths and adapters.

### 3. Cart and checkout data

- [ ] Move cart state, selectors, pure pricing and persistence into `features/cart/`. Restore saved carts at app store initialization and register the persistence listener. See [saved cart recovery](.scratch/storefront-architecture/issues/02-cart-persistence.md).
- [ ] Build the cart read composition in `app/hooks/useCartDetails.js`. Use one full-catalog query and cart items to derive availability, quantity and pricing through the cart feature. Supply the same result to cart and the legacy checkout route during the transition. Keep product queries outside loops and verify that no sequential product requests return. See [cart pricing](.scratch/storefront-architecture/issues/01-cart-pricing.md).
- [ ] Move cart components, wire cart actions through the app and update checkout to consume cart data via props or a composed cart preview. Make unavailable entries removable and block checkout while required prices are missing. Verify reload, quantity changes, last-item removal, clear cart and total consistency.

### 4. Checkout

- [ ] Move forms, validation, delivery requests and order requests into `features/checkout/`. Use an order mutation on the FakeStore instance and a checkout-owned Nova Poshta adapter. Keep Formik orchestration and stale-warehouse handling in checkout hooks. See [delivery selection](.scratch/storefront-architecture/issues/03-delivery-selection.md).
- [ ] Compose the checkout route with current cart data, cart preview and confirmation callback. Submit a snapshot of Redux cart entries, guard repeated submissions, handle error and retry, and clear applicable entries only on confirmation. Resolve the open concurrency and confirmation decisions in [order submission](.scratch/storefront-architecture/issues/04-order-submission.md).
- [ ] Use accessible MUI error and success states, with app-level feedback that survives navigation home. See [checkout feedback](.scratch/mui-migration/issues/03-checkout-feedback.md). Check all delivery and payment choices, validation, request outcomes and saved-cart behavior.

### 5. Cleanup and verification

- [x] Refactor `app/layout/Footer.jsx` using a colocated `footerStyles()` function. Apply the props destructuring and style conventions from `app/layout/Header.jsx` across the app shell and legacy components.
- [ ] Remove Bootstrap CDN and entry-point styles, `bootstrap` and `react-bootstrap` packages, and update the lockfile after a visual and source audit. See [Bootstrap removal](.scratch/mui-migration/issues/04-bootstrap-removal.md).
- [ ] Remove superseded legacy imports, adapters and directories. Audit import boundaries and cycles. Configure ESLint import zones (with resolver support for `@/`) to enforce the target dependency direction, then align contributor guidance with the implemented directories.
- [ ] Complete the acceptance checks below. Record results and resolve remaining scratch decisions.

## File migration inventory

Original paths in this table are relative to `src/`. Planned destination paths are relative to `src/fb/` unless otherwise specified. `src/main.jsx` remains the Vite entry point. Multiple legacy files can be merged when they implement the same responsibility. The final destinations below cover every tracked legacy source file and placeholder. Introduce new helpers and components alongside the work that needs them.

| Original path | Planned destination or action | Milestone |
| --- | --- | --- |
| `main.jsx` | Keep entry point and mount `app/AppProvider.jsx` and `app/App.jsx` | 1, 5 |
| `App.jsx` | `app/App.jsx`, extract `app/layout/StorefrontLayout.jsx` | 1 |
| `ROUTES/AppRoutes.jsx` | `app/AppRoutes.jsx` | 1 |
| `ROUTES/ProductList.jsx` | `app/routes/CatalogRoute.jsx` | 1, 2 |
| `ROUTES/CardProduct.jsx` | `app/routes/ProductRoute.jsx` | 1, 2 |
| `ROUTES/Cart.jsx` | `app/routes/CartRoute.jsx` | 1, 3 |
| `ROUTES/Checkout.jsx` | `app/routes/CheckoutRoute.jsx` | 1, 3, 4 |
| `componets/BaseTemplate/BaseTemplate.jsx` | Merged into `app/layout/StorefrontLayout.jsx` | 1 |
| `componets/Headers/HeaderHome/HeaderHome.jsx` | `app/layout/Header.jsx` | 1, 3 |
| `componets/Footers/Footer.jsx` | `app/layout/Footer.jsx` | 1 |
| `componets/Sidebar/Sidebar.jsx` | `features/catalog/components/CategoryNavigation.jsx` | 1, 2 |
| `componets/ProductList/ProductGrid.jsx` | `features/catalog/components/ProductGrid.jsx` | 2 |
| `componets/ProductList/ProductCard.jsx` | `features/catalog/components/ProductCard.jsx` | 2 |
| `componets/ProductList/CardPage.jsx` | `features/catalog/components/ProductDetails.jsx` | 2 |
| `componets/ProductList/LoadingIndicator.jsx` | `features/catalog/components/LoadingIndicator.jsx` | 2 |
| `componets/ProductList/NoProductsMesssage.jsx` | `features/catalog/components/NoProductsMessage.jsx` | 2 |
| `componets/CartWindow/CartWindow.jsx` | `features/cart/components/CartList.jsx` | 3 |
| `componets/CartWindow/child/ActionButtons.jsx` | `features/cart/components/CartActions.jsx` | 3 |
| `componets/CartWindow/child/ProductItem.jsx` | `features/cart/components/CartItem.jsx` | 3 |
| `componets/CartWindow/child/ProductImage.jsx` | `features/cart/components/ProductImage.jsx` | 3 |
| `componets/CartWindow/child/ProductTitle.jsx` | `features/cart/components/ProductTitle.jsx` | 3 |
| `componets/CartWindow/child/ProductQuantity.jsx` | `features/cart/components/CartQuantity.jsx` | 3 |
| `componets/CartWindow/child/ProductPrice.jsx` | `features/cart/components/ProductPrice.jsx` | 3 |
| `componets/CheckoutList/CheckoutList.jsx` | `features/checkout/components/CheckoutForm.jsx`, split `hooks/useCheckout.js`, `utils/validation.js`, `api/submitOrder.js` within checkout | 3, 4 |
| `componets/CheckoutList/child/ProductList.jsx` | Merge into `features/cart/components/CartPreview.jsx`, composed by `app/routes/CheckoutRoute.jsx` | 3, 4 |
| `componets/CheckoutList/child/ContactInfoForm.jsx` | `features/checkout/components/ContactInfoForm.jsx`, extract warehouse lookup to `api/getWarehouses.js` and `hooks/useWarehouses.js` within checkout | 4 |
| `componets/CheckoutList/child/DeliveryMethodForm.jsx` | `features/checkout/components/DeliveryMethodForm.jsx` | 4 |
| `componets/CheckoutList/child/PaymentMethodForm.jsx` | `features/checkout/components/PaymentMethodForm.jsx` | 4 |
| `componets/CheckoutList/child/CartSummary.jsx` | `features/checkout/components/OrderSummary.jsx` with totals supplied via props | 4 |
| `store/index.js` | `app/store.js` | 1, 3 |
| `store/API/slices/fakeStoreApi.js` | `lib/fakeStoreApi.js` and `features/catalog/api/catalogApi.js` | 2 |
| `store/slices/cartCount.js` | `features/cart/stores/cartCount.js`, `stores/cartSelectors.js`, `stores/cartPersistence.js` within cart | 3 |
| `store/slices/visibility.js` | Replaced by local state in `app/layout/CategoryMenu.jsx` | 1 |
| `utils/API_CONFIG_BASE.js` | `config/api.js` | 2 |
| `utils/routes.js` | `config/routes.js` | 1 |
| `styles/MUI/Search/index.js` | Colocate in `app/layout/Header.jsx` or a header style file | 1 |
| `styles/Other/countCartStyle/index.js` | Replace with MUI `Badge` styling in header | 1 |
| `styles/Other/CardHover/index.js` | `lib/cardStyles.js` for reused presentation styles | 1, 2, 3 |
| `img/Logo/Logo.png` | `assets/logo.png` | 1 |
| `fsd/app/.gitkeep` | Empty placeholder removed | Done |
| `fsd/entities/cart/.gitkeep` | Empty placeholder removed | Done |
| `fsd/pages/.gitkeep` | Empty placeholder removed | Done |
| `fsd/shared/.gitkeep` | Empty placeholder removed | Done |
| Repository root `vite.config.js`, `jsconfig.json` | Keep and align aliases | 1 |
| Repository root `index.html`, `package.json`, `package-lock.json` | Remove Bootstrap integration and declare any needed import-lint dependencies | 5 |
| Repository root `.eslintrc` | Configure import restrictions for feature and common directories | 5 |

## Acceptance checks

- Every completed milestone runs `npm run lint` and `npm run build`. Existing baseline findings are recorded and resolved as their code is migrated. Final lint and build pass.
- Verify `/`, `/category/:categoriesName`, `/card/:id`, `/cart` and `/checkout` including direct navigation, availability, empty and error cases, and the established add-to-cart behavior. Preserve the current `cartCount` storage key and `{ id, quantity }` item format.
- Confirm cart and checkout agree on quantities and totals. Exercise malformed storage, missing products, changing quantities, warehouse lookup races, submission failure, retry and success. Use controlled request responses and synthetic form data for checkout verification.
- Compare mobile and desktop visuals against the baseline and navigate the main flows by keyboard. Confirm source and manifests are free of Bootstrap usage, view components contain no direct requests or persistent storage calls, and imports follow the architecture rules.
- Current project evidence and unresolved behavior questions live in the [storefront architecture map](.scratch/storefront-architecture/map.md) and [MUI migration map](.scratch/mui-migration/map.md). Update their source links and statuses as each flow migrates.
