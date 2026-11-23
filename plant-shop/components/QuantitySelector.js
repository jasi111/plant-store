// A small "−  2  +" control, used on the product page and the cart page.
// Props:
//   value    - the current quantity
//   onChange - function called with the new quantity
//   max      - the highest allowed quantity (e.g. stock available)
//   min      - the lowest allowed quantity (default 1)
export default function QuantitySelector({ value, onChange, max, min = 1 }) {
  return (
    <div className="input-group quantity-selector">
      <button
        className="btn btn-outline-secondary"
        type="button"
        onClick={() => onChange(value - 1)}
        disabled={value <= min}
        aria-label="Decrease quantity"
      >
        −
      </button>
      <span className="form-control text-center">{value}</span>
      <button
        className="btn btn-outline-secondary"
        type="button"
        onClick={() => onChange(value + 1)}
        disabled={value >= max}
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  );
}
