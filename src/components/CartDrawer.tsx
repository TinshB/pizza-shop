import { useEffect, useRef } from 'react';
import { CRUSTS, EXTRA_TOPPINGS, SIZE_LABELS } from '../data/menu';
import type { OrderItem } from '../types';
import { formatPrice } from '../utils/format';
import PizzaArt from './PizzaArt';

interface Props {
  items: OrderItem[];
  onClose: () => void;
  onUpdateQuantity: (id: string, quantity: number) => void;
  onRemove: (id: string) => void;
  onEdit: (item: OrderItem) => void;
}

export default function CartDrawer({ items, onClose, onUpdateQuantity, onRemove, onEdit }: Props) {
  const drawerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const drawer = drawerRef.current;
    const previousFocus = document.activeElement as HTMLElement | null;
    drawer?.querySelector<HTMLElement>('button')?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key !== 'Tab' || !drawer) return;
      const focusable = drawer.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      } else if (!drawer.contains(document.activeElement)) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      previousFocus?.focus();
    };
  }, [onClose]);

  const total = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);

  const extrasLabel = (ids: string[]) =>
    ids
      .map((id) => EXTRA_TOPPINGS.find((t) => t.id === id)?.name)
      .filter(Boolean)
      .join(', ');

  return (
    <div className="dialog-overlay" onClick={onClose}>
      <aside
        ref={drawerRef}
        className="cart-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Your cart"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="cart-header">
          <h2>Your cart</h2>
          <button type="button" className="dialog-close cart-close" onClick={onClose} aria-label="Close cart">
            ×
          </button>
        </div>

        {items.length === 0 ? (
          <p className="cart-empty">Your cart is empty. Add a pizza from the menu to get started.</p>
        ) : (
          <>
            <ul className="cart-items">
              {items.map((item) => {
                const crust = CRUSTS.find((c) => c.id === item.crust);
                return (
                  <li key={item.id} className="cart-item">
                    <div className="cart-item-art">
                      <PizzaArt palette={item.pizza.palette} seed={item.pizza.id} />
                    </div>
                    <div className="cart-item-body">
                      <div className="cart-item-top">
                        <strong>{item.pizza.name}</strong>
                        <span>{formatPrice(item.unitPrice * item.quantity)}</span>
                      </div>
                      <p className="cart-item-meta">
                        {SIZE_LABELS[item.size]} · {crust?.label}
                        {item.extraToppings.length > 0 && ` · +${extrasLabel(item.extraToppings)}`}
                      </p>
                      <p className="cart-item-meta">{formatPrice(item.unitPrice)} each</p>
                      <div className="cart-item-actions">
                        <div className="qty">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                            aria-label={`Decrease quantity of ${item.pizza.name}`}
                          >
                            −
                          </button>
                          <span aria-live="polite">{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                            aria-label={`Increase quantity of ${item.pizza.name}`}
                          >
                            +
                          </button>
                        </div>
                        <button type="button" className="cart-edit" onClick={() => onEdit(item)}>
                          Edit
                        </button>
                        <button type="button" className="cart-remove" onClick={() => onRemove(item.id)}>
                          Remove
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="cart-footer">
              <div className="cart-total">
                <span>Total</span>
                <strong>{formatPrice(total)}</strong>
              </div>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
