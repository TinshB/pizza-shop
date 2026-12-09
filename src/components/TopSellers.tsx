import { PIZZAS } from '../data/menu';
import type { Pizza } from '../types';
import { formatPrice } from '../utils/format';
import PizzaArt from './PizzaArt';

interface Props {
  onSelect: (pizza: Pizza) => void;
}

const TOP_SELLER_COUNT = 4;

export default function TopSellers({ onSelect }: Props) {
  const topSellers = [...PIZZAS].sort((a, b) => a.salesRank - b.salesRank).slice(0, TOP_SELLER_COUNT);

  return (
    <section className="top-sellers" id="top-sellers" aria-labelledby="top-sellers-heading">
      <div className="top-sellers-header">
        <div>
          <p className="eyebrow">Top selling products</p>
          <h2 id="top-sellers-heading">Customer favourites this month</h2>
        </div>
        <p className="top-sellers-note">Ranked by total orders, so you can pick a proven favourite.</p>
      </div>

      <div className="top-seller-grid">
        {topSellers.map((pizza) => (
          <article className="top-seller-card" key={pizza.id}>
            <span className="sales-rank" aria-label={`Rank ${pizza.salesRank}`}>
              #{pizza.salesRank}
            </span>
            <PizzaArt palette={pizza.palette} seed={pizza.id} />
            <div className="top-seller-info">
              <h3>{pizza.name}</h3>
              <p>{pizza.unitsSoldLastMonth} sold this month</p>
            </div>
            <div className="top-seller-footer">
              <span>
                from <strong>{formatPrice(pizza.prices.small)}</strong>
              </span>
              <button
                type="button"
                className="btn-primary"
                onClick={() => onSelect(pizza)}
                aria-label={`Select ${pizza.name}`}
              >
                Select
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
