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

## What's included (phase 1: menu)

- Menu of 12 pizzas with an SVG illustration, description, and small/medium/large prices
- Category filter (Classics, Veggie, Meat lovers, Specialty) with counts
- Veg-only toggle and search across names, descriptions and toppings
- Bestseller and spicy badges, veg/non-veg indicator
- **Select** button wired to an `onSelect` handler in `App.tsx` (shows a placeholder notice for now)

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
    CategoryFilter.tsx
    PizzaCard.tsx
    PizzaArt.tsx           # generated SVG artwork
```

## Roadmap

1. **Select & customize**: open a pizza, choose size, crust and extra toppings (the `toppings` and `prices` fields are already in the data model)
2. **Cart**: add, update quantity and remove items; persist in `localStorage`; enable the header cart button
3. **Checkout**: delivery details form and order summary
4. **Payment**: mock payment step, then a real provider once a backend exists
5. **Backend**: replace `src/data/menu.ts` with an API
