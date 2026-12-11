import { useEffect, useMemo, useState } from 'react';
import { CRUSTS, EXTRA_TOPPINGS, SIZES, SIZE_LABELS } from '../data/menu';
import type { CrustId, OrderItem, Pizza, PizzaSize } from '../types';
import { formatPrice } from '../utils/format';
import PizzaArt from './PizzaArt';

interface Props {
  pizza: Pizza;
  onClose: () => void;
  onAdd: (item: OrderItem) => void;
  /** When set, the dialog edits this cart entry instead of creating a new one. */
  editing?: OrderItem;
}

export default function CustomizeDialog({ pizza, onClose, onAdd, editing }: Props) {
  const [size, setSize] = useState<PizzaSize>(editing?.size ?? 'medium');
  const [crust, setCrust] = useState<CrustId>(editing?.crust ?? 'classic-hand');
  const [extras, setExtras] = useState<Set<string>>(new Set(editing?.extraToppings ?? []));
  const [quantity, setQuantity] = useState(editing?.quantity ?? 1);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const toppings = useMemo(
    () => (pizza.isVeg ? EXTRA_TOPPINGS.filter((t) => t.isVeg) : EXTRA_TOPPINGS),
    [pizza],
  );

  const unitPrice = useMemo(() => {
    const crustDelta = CRUSTS.find((c) => c.id === crust)?.priceDelta ?? 0;
    const extrasTotal = EXTRA_TOPPINGS.filter((t) => extras.has(t.id)).reduce(
      (sum, t) => sum + t.price,
      0,
    );
    return pizza.prices[size] + crustDelta + extrasTotal;
  }, [pizza, size, crust, extras]);

  const toggleExtra = (id: string) => {
    setExtras((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const addToOrder = () => {
    onAdd({
      id: editing?.id ?? crypto.randomUUID(),
      pizza,
      size,
      crust,
      extraToppings: [...extras],
      quantity,
      unitPrice,
    });
  };

  return (
    <div className="dialog-overlay" onClick={onClose}>
      <div
        className="dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="customize-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className="dialog-close" onClick={onClose} aria-label="Close">
          ×
        </button>

        <div className="dialog-media">
          <PizzaArt palette={pizza.palette} seed={pizza.id} />
          <h2 id="customize-title">{pizza.name}</h2>
          <p>{pizza.description}</p>
        </div>

        <div className="dialog-options">
          <fieldset>
            <legend>Size</legend>
            <div className="option-row">
              {SIZES.map((s) => (
                <label key={s} className={`option-pill ${size === s ? 'option-active' : ''}`}>
                  <input
                    type="radio"
                    name="size"
                    value={s}
                    checked={size === s}
                    onChange={() => setSize(s)}
                  />
                  <span>{SIZE_LABELS[s]}</span>
                  <strong>{formatPrice(pizza.prices[s])}</strong>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend>Crust</legend>
            <div className="option-col">
              {CRUSTS.map((c) => (
                <label key={c.id} className={`option-line ${crust === c.id ? 'option-active' : ''}`}>
                  <input
                    type="radio"
                    name="crust"
                    value={c.id}
                    checked={crust === c.id}
                    onChange={() => setCrust(c.id)}
                  />
                  <span>{c.label}</span>
                  <strong>{c.priceDelta > 0 ? `+${formatPrice(c.priceDelta)}` : 'Free'}</strong>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend>Extra toppings</legend>
            <div className="option-row">
              {toppings.map((t) => (
                <label key={t.id} className={`option-pill ${extras.has(t.id) ? 'option-active' : ''}`}>
                  <input
                    type="checkbox"
                    checked={extras.has(t.id)}
                    onChange={() => toggleExtra(t.id)}
                  />
                  <span>{t.name}</span>
                  <strong>+{formatPrice(t.price)}</strong>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="dialog-footer">
            <div className="qty">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                disabled={quantity <= 1}
                aria-label="Decrease quantity"
              >
                −
              </button>
              <span aria-live="polite">{quantity}</span>
              <button type="button" onClick={() => setQuantity((q) => q + 1)} aria-label="Increase quantity">
                +
              </button>
            </div>
            <button type="button" className="btn-primary" onClick={addToOrder}>
              {editing ? 'Update item' : 'Add to order'} · {formatPrice(unitPrice * quantity)}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
