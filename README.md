# HW 99. Final Project

Develop a basic online store with a catalog, a product page, a cart, and a checkout page.

## Functional requirements

### Catalog

- Show the list of products.
- Let customers filter products by category and price.
- Let customers find products with keywords.
- Divide long product lists into pages.

### Product page

- Show the product name, description, price, image, and stock availability.
- Let customers select the quantity to add to the cart.
- Let customers add the product to the cart.
- Let customers see similar products.

### Cart

- Show the products in the cart.
- Let customers change quantities or remove products.
- Show the total cost of the order.
- Let customers go to checkout.

### Checkout

- Supply a form for the first name, last name, contact telephone number, and email address.
- Supply a form for the delivery address.
- Let customers select a delivery method.
- Let customers select a payment method.
- After the system accepts the order, send a confirmation message.

## Nonfunctional requirements

The user interface (UI) must be easy to understand and operate.
The layout must adapt to mobile phones, tablets, and desktop computers.

## Required technologies

- HTML, CSS, SCSS, npm, JavaScript (JS)
- React, Redux, RTKQuery, Material UI (MUI), React Router, PropTypes, lodash, classnames

## Application programming interface (API) references

- <https://fakestoreapi.com/docs>
- <https://novapost.com/en-ro/for-business/api/>
- <https://api.novapost.pl/developers/index.html#overview>
- <https://developers.novaposhta.ua/>

## Architecture migration

The planned architecture follows [Bulletproof React](https://github.com/alan2207/bulletproof-react).

- [Architecture rules](BULLETPROOF_REACT_RULES.md)
- [Migration roadmap and file inventory](ROADMAP.md)
- [Adding future features](MODULE_EXPANSION_PLAN.md)
- [Cart and checkout migration decisions](.scratch/storefront-architecture/map.md)
- [MUI migration decisions](.scratch/mui-migration/map.md)
