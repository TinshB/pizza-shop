import { useCallback, useEffect, useState } from 'react';
import Header from './components/Header';
import MenuPage from './components/MenuPage';
import CustomizeDialog from './components/CustomizeDialog';
import CartDrawer from './components/CartDrawer';
import type { OrderItem, Pizza } from './types';
import { PIZZAS, SIZE_LABELS } from './data/menu';
import { formatPrice } from './utils/format';

const CART_STORAGE_KEY = 'slice-house-cart';

function loadCart(): OrderItem[] {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Omit<OrderItem, 'pizza'>[] & { pizzaId?: string }[];
    if (!Array.isArray(parsed)) return [];
    return parsed.flatMap((entry) => {
      const pizzaId = (entry as { pizzaId?: string }).pizzaId;
      const pizza = PIZZAS.find((p) => p.id === pizzaId);
      if (!pizza) return [];
      const { pizzaId: _pizzaId, ...rest } = entry as OrderItem & { pizzaId?: string };
      return [{ ...rest, pizza }];
    });
  } catch {
    return [];
  }
}

export default function App() {
  const [selected, setSelected] = useState<Pizza | null>(null);
  const [editing, setEditing] = useState<OrderItem | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [order, setOrder] = useState<OrderItem[]>(loadCart);
  const [added, setAdded] = useState<OrderItem | null>(null);

  useEffect(() => {
    const serializable = order.map(({ pizza, ...rest }) => ({ ...rest, pizzaId: pizza.id }));
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(serializable));
    } catch {
      // Storage unavailable (private mode, blocked cookies, quota): cart still works in memory.
    }
  }, [order]);

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === CART_STORAGE_KEY) setOrder(loadCart());
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const itemCount = order.reduce((sum, item) => sum + item.quantity, 0);

  const addToOrder = (item: OrderItem) => {
    setOrder((prev) => [...prev, item]);
    setSelected(null);
    setAdded(item);
  };

  const updateItem = (item: OrderItem) => {
    setOrder((prev) => prev.map((existing) => (existing.id === item.id ? item : existing)));
    setEditing(null);
    setAdded(item);
  };

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity < 1) {
      removeItem(id);
      return;
    }
    setOrder((prev) => prev.map((item) => (item.id === id ? { ...item, quantity } : item)));
  };

  const removeItem = (id: string) => {
    setOrder((prev) => prev.filter((item) => item.id !== id));
  };

  const closeCart = useCallback(() => setCartOpen(false), []);

  const editItem = (item: OrderItem) => {
    setCartOpen(false);
    setEditing(item);
  };

  return (
    <>
      <Header itemCount={itemCount} onCartClick={() => setCartOpen(true)} />
      <main className="container">
        <MenuPage onSelect={setSelected} />
      </main>
      {selected && (
        <CustomizeDialog pizza={selected} onClose={() => setSelected(null)} onAdd={addToOrder} />
      )}
      {editing && (
        <CustomizeDialog
          pizza={editing.pizza}
          editing={editing}
          onClose={() => setEditing(null)}
          onAdd={updateItem}
        />
      )}
      {cartOpen && (
        <CartDrawer
          items={order}
          onClose={closeCart}
          onUpdateQuantity={updateQuantity}
          onRemove={removeItem}
          onEdit={editItem}
        />
      )}
      {added && (
        <div className="toast" role="status">
          <span>
            <strong>
              {added.quantity}× {added.pizza.name}
            </strong>{' '}
            ({SIZE_LABELS[added.size]}) added to your order · {formatPrice(added.unitPrice * added.quantity)}
          </span>
          <button type="button" className="toast-close" onClick={() => setAdded(null)} aria-label="Dismiss">
            ×
          </button>
        </div>
      )}
    </>
  );
}
