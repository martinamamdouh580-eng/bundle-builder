export function QuantityStepper({ quantity, onChange, min = 0, max = 9, size = 'md' }) {
  const dec = () => onChange(Math.max(min, quantity - 1));
  const inc = () => onChange(Math.min(max, quantity + 1));
  return (
    <div className={`stepper stepper--${size}`}>
      <button
        type="button"
        className="stepper__btn"
        onClick={dec}
        disabled={quantity <= min}
        aria-label="Decrease quantity"
      >
        &minus;
      </button>
      <span className="stepper__value" aria-live="polite">{quantity}</span>
      <button
        type="button"
        className="stepper__btn"
        onClick={inc}
        disabled={quantity >= max}
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  );
}
