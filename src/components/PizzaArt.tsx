interface Props {
  palette: [string, string];
  seed: string;
}

/** Simple SVG pizza illustration so the menu needs no image assets. */
export default function PizzaArt({ palette, seed }: Props) {
  const [topping, cheese] = palette;

  // Deterministic topping positions derived from the pizza id.
  let h = 0;
  for (const ch of seed) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const rand = () => {
    h = (Math.imul(h, 1103515245) + 12345) >>> 0;
    return (h % 1000) / 1000;
  };
  const dots = Array.from({ length: 10 }, () => {
    const angle = rand() * Math.PI * 2;
    const r = 10 + rand() * 28;
    return { x: 60 + Math.cos(angle) * r, y: 60 + Math.sin(angle) * r, s: 4.5 + rand() * 3 };
  });

  return (
    <svg viewBox="0 0 120 120" className="pizza-art" aria-hidden="true">
      <circle cx="60" cy="60" r="54" fill="#d9a35b" />
      <circle cx="60" cy="60" r="46" fill="#c0392b" opacity="0.85" />
      <circle cx="60" cy="60" r="44" fill={cheese} />
      {dots.map((d, i) => (
        <circle key={i} cx={d.x} cy={d.y} r={d.s} fill={topping} />
      ))}
      <path d="M60 60 L60 6 M60 60 L106.8 87 M60 60 L13.2 87" stroke="#b9853f" strokeWidth="1.5" opacity="0.6" />
    </svg>
  );
}
