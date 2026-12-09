import { useMemo, useState } from 'react';
import { CATEGORIES, PIZZAS } from '../data/menu';
import type { Pizza } from '../types';
import CategoryFilter, { type CategoryFilterValue } from './CategoryFilter';
import PizzaCard from './PizzaCard';
import TopSellers from './TopSellers';

interface Props {
  onSelect: (pizza: Pizza) => void;
}

export default function MenuPage({ onSelect }: Props) {
  const [category, setCategory] = useState<CategoryFilterValue>('all');
  const [query, setQuery] = useState('');
  const [vegOnly, setVegOnly] = useState(false);

  const counts = useMemo(() => {
    const result = Object.fromEntries(CATEGORIES.map((c) => [c.id, 0])) as Record<CategoryFilterValue, number>;
    for (const p of PIZZAS) {
      if (vegOnly && !p.isVeg) continue;
      result.all += 1;
      result[p.category] += 1;
    }
    return result;
  }, [vegOnly]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PIZZAS.filter(
      (p) =>
        (category === 'all' || p.category === category) &&
        (!vegOnly || p.isVeg) &&
        (!q ||
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.toppings.some((t) => t.toLowerCase().includes(q))),
    );
  }, [category, query, vegOnly]);

  return (
    <section id="menu" aria-labelledby="menu-heading">
      <div className="hero">
        <h1 id="menu-heading">Our Menu</h1>
        <p>Hand-stretched dough, slow-cooked sauce, baked fresh in a stone oven.</p>
      </div>

      <TopSellers onSelect={onSelect} />

      <div className="toolbar">
        <CategoryFilter value={category} counts={counts} onChange={setCategory} />
        <div className="toolbar-right">
          <label className="toggle">
            <input type="checkbox" checked={vegOnly} onChange={(e) => setVegOnly(e.target.checked)} />
            <span className="diet diet-veg" aria-hidden="true" /> Veg only
          </label>
          <input
            type="search"
            className="search"
            placeholder="Search pizzas or toppings…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search menu"
          />
        </div>
      </div>

      {visible.length > 0 ? (
        <div className="grid">
          {visible.map((p) => (
            <PizzaCard key={p.id} pizza={p} onSelect={onSelect} />
          ))}
        </div>
      ) : (
        <p className="empty">No pizzas match your filters. Try a different search or category.</p>
      )}
    </section>
  );
}
