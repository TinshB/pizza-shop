import { useState } from 'react';
import Header from './components/Header';
import MenuPage from './components/MenuPage';
import CustomizeDialog from './components/CustomizeDialog';
import type { OrderItem, Pizza } from './types';
import { SIZE_LABELS } from './data/menu';
import { formatPrice } from './utils/format';

export default function App() {
  const [selected, setSelected] = useState<Pizza | null>(null);
  const [order, setOrder] = useState<OrderItem[]>([]);
  const [added, setAdded] = useState<OrderItem | null>(null);

  const itemCount = order.reduce((sum, item) => sum + item.quantity, 0);

  const addToOrder = (item: OrderItem) => {
    setOrder((prev) => [...prev, item]);
    setSelected(null);
    setAdded(item);
  };

  return (
    <>
      <Header itemCount={itemCount} />
      <main className="container">
        <MenuPage onSelect={setSelected} />
      </main>
      {selected && (
        <CustomizeDialog pizza={selected} onClose={() => setSelected(null)} onAdd={addToOrder} />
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
