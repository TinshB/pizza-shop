import { CATEGORIES } from '../data/menu';
import type { PizzaCategory } from '../types';

export type CategoryFilterValue = PizzaCategory | 'all';

interface Props {
  value: CategoryFilterValue;
  counts: Record<CategoryFilterValue, number>;
  onChange: (value: CategoryFilterValue) => void;
}

export default function CategoryFilter({ value, counts, onChange }: Props) {
  return (
    <div className="chips" role="group" aria-label="Pizza categories">
      {CATEGORIES.map((c) => (
        <button
          key={c.id}
          type="button"
          aria-pressed={value === c.id}
          className={`chip${value === c.id ? ' chip-active' : ''}`}
          onClick={() => onChange(c.id)}
        >
          {c.label}
          <span className="chip-count">{counts[c.id]}</span>
        </button>
      ))}
    </div>
  );
}
