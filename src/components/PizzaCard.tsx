import { SIZES, SIZE_LABELS } from '../data/menu';
import type { Pizza } from '../types';
import { formatPrice } from '../utils/format';
import PizzaArt from './PizzaArt';

interface Props {
  pizza: Pizza;
  onSelect: (pizza: Pizza) => void;
}

export default function PizzaCard({ pizza, onSelect }: Props) {
  const dietLabel = pizza.isVeg ? 'Vegetarian' : 'Non-vegetarian';

  return (
    <article className="card">
      <div className="card-media">
        <PizzaArt palette={pizza.palette} seed={pizza.id} />
        <div className="badges">
          {pizza.isBestseller && <span className="badge badge-best">Bestseller</span>}
          {pizza.isSpicy && <span className="badge badge-spicy">Spicy</span>}
        </div>
      </div>

      <div className="card-body">
        <div className="card-title-row">
          <span className={`diet ${pizza.isVeg ? 'diet-veg' : 'diet-nonveg'}`} title={dietLabel} role="img" aria-label={dietLabel} />
          <h3 className="card-title">{pizza.name}</h3>
        </div>
        <p className="card-desc">{pizza.description}</p>

        <ul className="sizes" aria-label="Prices by size">
          {SIZES.map((size) => (
            <li key={size}>
              <span>{SIZE_LABELS[size]}</span>
              <strong>{formatPrice(pizza.prices[size])}</strong>
            </li>
          ))}
        </ul>

        <div className="card-footer">
          <span className="from-price">
            from <strong>{formatPrice(pizza.prices.small)}</strong>
          </span>
          <button type="button" className="btn-primary" onClick={() => onSelect(pizza)}>
            Select
          </button>
        </div>
      </div>
    </article>
  );
}
