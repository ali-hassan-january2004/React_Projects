interface Props {
  quantity: number;
  onIncrease: () => void;
  onDecrease: () => void;
}

export default function QuantityControl({
  quantity,
  onIncrease,
  onDecrease,
}: Props) {
  const btn =
    "grid h-8 w-8 place-items-center rounded-lg border border-stone-200 bg-white text-base leading-none text-stone-700 transition hover:border-emerald-800 hover:text-emerald-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700";
  return (
    <div className="flex items-center gap-2">
      <button onClick={onDecrease} aria-label="Decrease quantity" className={btn}>
        <span aria-hidden="true">−</span>
      </button>
      <span className="w-6 text-center text-sm font-semibold tabular-nums">{quantity}</span>
      <button onClick={onIncrease} aria-label="Increase quantity" className={btn}>
        <span aria-hidden="true">+</span>
      </button>
    </div>
  );
}
