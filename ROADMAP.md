# Bulletproof React storefront migration roadmap

**Status** — Milestones 1 and 2 are complete. Milestone 3 implementation is complete. Manual verification remains open.
The storefront uses the [MUI shell](src/fb/app/layout/StorefrontLayout.jsx).

The [catalog feature](src/fb/features/catalog/) and the [cart feature](src/fb/features/cart/) contain the product queries, components, cart state, persistence, and pricing.
The app routes supply callbacks that use the cart actions from `src/fb/features/cart/stores/cartCount.js`.
The checkout view still uses `src/componets/`. Move it in milestone 4.
Keep Bootstrap stylesheets and packages until the milestone 5 audit.

Migrate one feature at a time as specified in the [Bulletproof React architecture rules](BULLETPROOF_REACT_RULES.md).
Keep JavaScript, React Router, Redux Toolkit, RTK Query, Material UI (MUI), Formik, and Yup.
Keep the shopping workflows, URLs, saved cart, and integration contracts.
Include the MUI migration and reliability corrections in these milestones.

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

Paths such as `app/`, `features/`, `config/`, and `lib/` are relative to `src/fb/`.
Make common directories and feature subdirectories when you add the applicable code.
See the [feature expansion plan](MODULE_EXPANSION_PLAN.md).

The app connects independent features.
Features can use common root modules.
Import definitions directly from the files that define them.

## Migration milestones

For all remaining milestones, follow the [component conventions](BULLETPROOF_REACT_RULES.md#5-react-mui-and-naming-conventions).
Destructure props at the start of the component function body.
Move MUI `sx` definitions into named style functions below their components.

### 1. Baseline and app shell

#### Storefront baseline (2026-12-22, `41f8963`)

- `npm run build` passed. The minified JavaScript chunk was 533.49 kB (171.51 kB gzip). This exceeded the Vite warning threshold of 500 kB.
- `npm run lint` passed with no errors or warnings. On 2026-12-19, the result was 171 errors and 2 warnings.
- Commit `f12ce29` removed two calls to `useGetProductByIdQuery` from map callbacks in `CheckoutList.jsx` and its child `ProductList.jsx`. Checkout now queries the catalog at the top level.
- At 390 px, all five routes had horizontal overflow. At the two test widths, Tab skipped Categories.

#### Completed work

- [x] Record the build and lint results, checkout hook history, desktop and mobile screenshots, and [keyboard observations](.scratch/mui-migration/issues/01-visual-baseline.md).
- [x] Make the initial directories in `src/fb/`.
- [x] Remove the empty `src/fsd/` structure.
- [x] Mount [AppProvider](src/fb/app/AppProvider.jsx) and the app from `src/main.jsx`.
- [x] Move route composition, layout, store, route constants, logo, and common styles to `src/fb/`.
- [x] Configure the MUI theme.
- [x] Set `@/` to refer to `src/` in Vite and `jsconfig.json`.
- [x] Replace the shell layout and Bootstrap controls with MUI.
- [x] Pass the cart count and category menu through layout props.
- [x] Keep menu visibility in local state. See the [layout decision and keyboard checks](.scratch/mui-migration/issues/02-mui-shell.md).

#### MUI shell verification (2026-12-22)

Lint and the production build passed.
The JavaScript chunk was 552.39 kB (177.06 kB gzip).
This exceeded the 500 kB warning threshold.

Chromium loaded all five routes without horizontal page overflow at 320, 390, 768, 1024, and 1440 px.
At the two baseline widths, each route had one header, one navigation region, one main region, and one footer.

The checks confirmed keyboard access to categories and focus restoration after the mobile drawer closed.
The cart badge changed as expected (2 → 3 → 2).
The checks also confirmed product addition, checkout navigation, and focus movement through the initial form.

### 2. Catalog

- [x] Move the FakeStore base configuration to `config/api.js`.
- [x] Move the RTK Query instance to `lib/fakeStoreApi.js`.
- [x] Use endpoint injection to move product and category endpoint declarations and hooks to `features/catalog/api/`.
- [x] Keep the registration and cache behavior of `fakeStoreApi`.
- [x] Move category navigation, product grid, cards, product details, and loading and empty views to `features/catalog/components/`.
- [x] Use the route parameters in `CatalogRoute` and `ProductRoute` to select the product queries.
- [x] Pass category data from `CategoryMenu` to `CategoryNavigation`.
- [x] Supply callbacks from the app to add products to the cart.
- [x] Until milestone 3, use the legacy cart action.
- [x] Remove the cart action from **Back to menu** in `ProductDetails.jsx`.
- [ ] Verify that only **Add to Cart** changes the quantity on the product page.
- [ ] Examine category navigation, direct product links, prices, and the Add to Cart action.
- [ ] Examine the loading, empty, and error states. Test **Retry** after a failed request.
- [ ] Run `npm run lint` and `npm run build` for milestone 2.
- [x] Remove the old catalog paths and adapters after migration.

### 3. Cart and checkout data

- [x] Move cart state, selectors, pure price calculations, and persistence to `features/cart/`.
- [x] At app store initialization, restore saved carts. See [saved cart recovery](.scratch/storefront-architecture/issues/02-cart-persistence.md).
- [x] Register the persistence listener.
- [x] Use cart entries and one query for the complete catalog in `app/hooks/useCartDetails.js`.
- [x] Use the cart feature to calculate availability, quantity, and prices. See [cart pricing](.scratch/storefront-architecture/issues/01-cart-pricing.md).
- [x] Supply the same result to `CartRoute` and `CheckoutRoute` while they use the legacy views.
- [x] Keep the catalog query outside loops when you move it to `useCartDetails`.
- [x] Make sure that sequential product requests do not occur again.
- [x] Move the cart components.
- [x] Update the `addToCart` imports in `CatalogRoute` and `ProductRoute` to use `@/fb/features/cart/stores/cartCount.js`.
- [x] Connect the cart actions through the app.
- [x] Supply cart data to checkout through props or a cart preview that the app assembles.
- [x] Let customers remove unavailable entries.
- [x] If a necessary price is missing, prevent checkout.
- [ ] Examine page reloads, quantity changes, removal of the last item, cart clearing, and agreement between totals.

### 4. Checkout

- [ ] Move forms, validation, delivery requests, and order requests to `features/checkout/`.
- [ ] Use an order mutation on the FakeStore instance.
- [ ] Use a Nova Poshta adapter in checkout.
- [ ] Control Formik and obsolete warehouse responses through checkout hooks. See [delivery selection](.scratch/storefront-architecture/issues/03-delivery-selection.md).
- [ ] In the checkout route, connect current cart data, a cart preview, and a confirmation callback.
- [ ] Submit a snapshot of the Redux cart entries.
- [ ] Prevent repeated submissions.
- [ ] Handle errors and retries.
- [ ] Clear applicable entries only after confirmation.
- [ ] Resolve the [open questions about concurrent changes and order confirmation](.scratch/storefront-architecture/issues/04-order-submission.md).
- [ ] Use accessible MUI messages for errors and success. See [checkout feedback](.scratch/mui-migration/issues/03-checkout-feedback.md).
- [ ] Keep the app notification on the screen after navigation to the home page.
- [ ] Examine all delivery and payment options, validation, request results, and saved cart behavior.

### 5. Cleanup and verification

- [x] Refactor `app/layout/Footer.jsx` with a `footerStyles()` function in the same file.
- [x] Apply the prop destructuring and style conventions from `app/layout/Header.jsx` to the app shell and legacy components.
- [ ] Examine the source code and visual appearance before [Bootstrap removal](.scratch/mui-migration/issues/04-bootstrap-removal.md).
- [ ] Remove the Bootstrap styles from the content delivery network (CDN) link and the entry point.
- [ ] Remove the `bootstrap` and `react-bootstrap` packages.
- [ ] Update the lockfile.
- [ ] Remove obsolete legacy imports, adapters, and directories.
- [ ] Examine import boundaries and dependency cycles.
- [ ] Configure ESLint import zones and resolver support for `@/` to enforce the specified dependency direction.
- [ ] Update the contributor instructions to match the actual directories.
- [ ] Complete the acceptance checks below.
- [ ] Record the results.
- [ ] Resolve the remaining questions in `.scratch/`.

## File migration inventory

Original paths are relative to `src/`.
Unless specified otherwise, destinations are relative to `src/fb/`.
The Vite entry point remains `src/main.jsx`.

The table includes each tracked legacy source file and placeholder.
You can merge legacy files that have the same function.
Add new helpers and components when the work needs them.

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
| `componets/CartWindow/CartWindow.jsx` | `features/cart/components/CartList.jsx` | 3 ✓ |
| `componets/CartWindow/child/ActionButtons.jsx` | `features/cart/components/CartActions.jsx` | 3 ✓ |
| `componets/CartWindow/child/ProductItem.jsx` | `features/cart/components/CartItem.jsx` | 3 ✓ |
| `componets/CartWindow/child/ProductImage.jsx` | `features/cart/components/ProductImage.jsx` | 3 ✓ |
| `componets/CartWindow/child/ProductTitle.jsx` | `features/cart/components/ProductTitle.jsx` | 3 ✓ |
| `componets/CartWindow/child/ProductQuantity.jsx` | `features/cart/components/CartQuantity.jsx` | 3 ✓ |
| `componets/CartWindow/child/ProductPrice.jsx` | `features/cart/components/ProductPrice.jsx` | 3 ✓ |
| `componets/CheckoutList/CheckoutList.jsx` | `features/checkout/components/CheckoutForm.jsx`, split `hooks/useCheckout.js`, `utils/validation.js`, `api/submitOrder.js` within checkout | 3, 4 |
| `componets/CheckoutList/child/ProductList.jsx` | Merge into `features/cart/components/CartPreview.jsx`, composed by `app/routes/CheckoutRoute.jsx` | 3, 4 |
| `componets/CheckoutList/child/ContactInfoForm.jsx` | `features/checkout/components/ContactInfoForm.jsx`, extract warehouse lookup to `api/getWarehouses.js` and `hooks/useWarehouses.js` within checkout | 4 |
| `componets/CheckoutList/child/DeliveryMethodForm.jsx` | `features/checkout/components/DeliveryMethodForm.jsx` | 4 |
| `componets/CheckoutList/child/PaymentMethodForm.jsx` | `features/checkout/components/PaymentMethodForm.jsx` | 4 |
| `componets/CheckoutList/child/CartSummary.jsx` | `features/checkout/components/OrderSummary.jsx` with totals supplied via props | 4 |
| `store/index.js` | `app/store.js` | 1, 3 |
| `store/API/slices/fakeStoreApi.js` | `lib/fakeStoreApi.js` and `features/catalog/api/catalogApi.js` | 2 |
| `store/slices/cartCount.js` | `features/cart/stores/cartCount.js`, `stores/cartSelectors.js`, `stores/cartPersistence.js` within cart | 3 ✓ |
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

1. At each completed milestone, run `npm run lint` and `npm run build`.
2. Record the baseline problems.
3. During migration of the applicable code, correct these problems.
4. Examine `/`, `/category/:categoriesName`, `/card/:id`, `/cart`, and `/checkout`.
5. Include direct navigation, product availability, empty results, errors, and the existing Add to Cart behavior.
6. Keep the `cartCount` storage key and the `{ id, quantity }` item format.
7. Make sure that quantities and totals agree in the cart and at checkout.
8. Examine invalid storage data, missing products, and quantity changes.
9. For checkout checks, use controlled responses and synthetic form data.
10. Include warehouse lookup race conditions, submission failure, retry, and success.
11. Compare the mobile and desktop views with the baseline.
12. Use the keyboard for the main workflows.
13. Make sure that the source files and manifests contain no Bootstrap references.
14. Make sure that view components make no direct requests or calls to persistent storage.
15. Make sure that imports follow the architecture rules.
16. Make sure that the final lint and build commands pass.

The [storefront architecture map](.scratch/storefront-architecture/map.md) and [MUI migration map](.scratch/mui-migration/map.md) contain project evidence and open questions.
As you migrate each workflow, update the source links and status information in the two maps.
