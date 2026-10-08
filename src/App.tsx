import { useState } from 'react';
import Header from './components/Header';
import MenuPage from './components/MenuPage';
import type { Pizza } from './types';

export default function App() {
  // Placeholder for the upcoming select & customize step.
  const [selected, setSelected] = useState<Pizza | null>(null);

  return (
    <>
      <Header />
      <main className="container">
        <MenuPage onSelect={setSelected} />
      </main>
      {selected && (
        <div className="toast" role="status">
          <span>
            <strong>{selected.name}</strong> selected. Customizing and ordering are coming soon.
          </span>
          <button type="button" className="toast-close" onClick={() => setSelected(null)} aria-label="Dismiss">
            ×
          </button>
        </div>
      )}
    </>
  );
}
