interface Props {
  itemCount: number;
  onCartClick: () => void;
}

export default function Header({ itemCount, onCartClick }: Props) {
  return (
    <header className="header">
      <div className="container header-inner">
        <a href="/" className="brand">
          <img src="/favicon.svg" alt="" width={32} height={32} />
          <span>Slice House</span>
        </a>
        <nav className="nav" aria-label="Main">
          <a href="#top-sellers" className="nav-link">
            Top sellers
          </a>
          <a href="#menu" className="nav-link active">
            Menu
          </a>
          <button type="button" className="cart-button" onClick={onCartClick}>
            Cart <span className="cart-count">{itemCount}</span>
          </button>
        </nav>
      </div>
    </header>
  );
}
