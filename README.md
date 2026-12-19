# HW 99. Final Project

Розробити базову версію інтернет-магазину, що включає сторінку каталогу, сторінку товару, корзину та оформлення замовлення.

Функціональні вимоги:

1. Сторінка каталогу:
- Відображення списку товарів.
- Можливість фільтрації товарів за категоріями, ціною.
- Пошук товарів за ключовими словами.
- Пагінація для великої кількості товарів.

2. Сторінка товару:
- Відображення детальної інформації про товар: назва, опис, ціна, зображення, наявність на складі.
- Можливість додавання товару в корзину.
- Можливість вибору кількості товару для додавання в корзину.
- Можливість перегляду схожих товарів.

3. Корзина:
- Відображення доданих товарів з можливістю редагування кількості або видалення товарів.
- Відображення загальної вартості замовлення.
- Можливість переходу до оформлення замовлення.

4. Оформлення замовлення:
- Форма для введення особистих даних (ім'я, прізвище, контактний телефон, email).
- Форма для введення адреси доставки.
- Вибір способу доставки.
- Вибір способу оплати.
- відправка повідомлення про успішне оформлення замовлення.

Нефункціональні вимоги:
1. Інтерфейс користувача:
- Інтуїтивно зрозумілий і зручний інтерфейс.
- Адаптивний дизайн для коректного відображення на різних пристроях (мобільні телефони, планшети, десктопи).

Обязательный Стек применения:

HTML, CSS, SCSS, npm, JS
React, Redux, RTKQuery, MUI, React Router, PropTypes, lodash, classnames

API:

https://fakestoreapi.com/docs
https://novapost.com/en-ro/for-business/api/
https://api.novapost.pl/developers/index.html#overview
https://developers.novaposhta.ua/

## Architecture migration

The planned architecture follows [Bulletproof React](https://github.com/alan2207/bulletproof-react).

- [Architecture rules](BULLETPROOF_REACT_RULES.md)
- [Migration roadmap and file inventory](ROADMAP.md)
- [Adding future features](MODULE_EXPANSION_PLAN.md)
- [Cart and checkout migration decisions](.scratch/storefront-architecture/map.md)
- [MUI migration decisions](.scratch/mui-migration/map.md)
