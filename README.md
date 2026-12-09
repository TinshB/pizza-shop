# Slice House · Pizza Shop

A frontend-only pizza ordering app built with React, TypeScript and Vite. All data is static (`src/data/menu.ts`); no backend is required.

## Getting started

Requires Node.js `^20.19.0` or `>=22.12.0`.

```bash
npm install
npm run dev       # start the dev server at http://localhost:5173
npm run build     # type-check and build to dist/
npm run preview   # serve the production build
```

## What's included (phases 1–2: menu & customization)

- Top-selling products section ranking the four most-ordered pizzas by monthly sales
- Menu of 12 pizzas with an SVG illustration, description, and small/medium/large prices
- Category filter (Classics, Veggie, Meat lovers, Specialty) with counts
- Veg-only toggle and search across names, descriptions and toppings
- Bestseller and spicy badges, veg/non-veg indicator
- **Select** opens a customization dialog: size, crust (hand-tossed, thin, stuffed, gluten-free) and extra toppings (veg extras only for veg pizzas), with a quantity stepper and live price
- **Add to order** collects `OrderItem`s in `App.tsx`, updates the header cart count and confirms with a toast

## Project structure

```
src/
  App.tsx                  # app shell; holds the selected pizza
  types.ts                 # Pizza, PizzaSize, PizzaCategory
  data/menu.ts             # static menu, categories, size labels
  utils/format.ts          # price formatting
  components/
    Header.tsx             # brand, nav, cart placeholder
    MenuPage.tsx           # filters, search, grid
    TopSellers.tsx         # ranked top-selling product shortcuts
    CategoryFilter.tsx
    PizzaCard.tsx
    PizzaArt.tsx           # generated SVG artwork
    CustomizeDialog.tsx    # size / crust / extras / quantity picker
```

## Roadmap

1. ~~**Select & customize**~~: done — `CustomizeDialog` with size, crust (`CRUSTS`) and extra toppings (`EXTRA_TOPPINGS`)
2. ~~**Top sellers**~~: done — static sales ranking in `src/data/menu.ts`; replace with API-backed sales data when the backend exists
3. **Cart**: add, update quantity and remove items; persist in `localStorage`; enable the header cart button
4. **Checkout**: delivery details form and order summary
5. **Payment**: mock payment step, then a real provider once a backend exists
6. **Backend**: replace `src/data/menu.ts` with an API
