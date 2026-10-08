export default function Header() {
  return (
    <header className="header">
      <div className="container header-inner">
        <a href="/" className="brand">
          <img src="/favicon.svg" alt="" width={32} height={32} />
          <span>Slice House</span>
        </a>
        <nav className="nav" aria-label="Main">
          <a href="#menu" className="nav-link active">
            Menu
          </a>
          <button type="button" className="cart-button" disabled title="Cart coming soon">
            Cart <span className="cart-count">0</span>
          </button>
        </nav>
      </div>
    </header>
  );
}
