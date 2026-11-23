import { useCart } from "../../hooks/useCart";
import QuantityControl from "./QuantityControl";
import type { CartItem } from "../../types/cart";

export default function CartItemRow({ item }: { item: CartItem }) {
  const { increaseQty, decreaseQty, removeItem } = useCart();

  return (
    <li className="grid grid-cols-[auto_1fr_auto] items-center gap-3 border-b border-stone-200/80 py-5 last:border-0 sm:gap-5">
      <img
        src={item.thumbnail}
        alt={item.title}
        className="h-20 w-20 rounded-xl bg-[#f3f2ed] object-contain p-2 sm:h-24 sm:w-24"
      />
      <div className="min-w-0">
        <p className="line-clamp-2 font-semibold leading-5 text-stone-900">{item.title}</p>
        <p className="mt-1 text-sm text-stone-500">${item.price.toFixed(2)} each</p>
        <button
          onClick={() => removeItem(item.id)}
          className="mt-2 text-xs font-semibold text-stone-500 underline decoration-stone-300 underline-offset-4 transition hover:text-red-700 hover:decoration-red-300"
        >
          Remove
        </button>
      </div>
      <div className="col-span-3 flex items-center justify-between border-t border-stone-100 pt-3 sm:col-span-1 sm:flex-col sm:items-end sm:border-0 sm:pt-0">
        <QuantityControl
          quantity={item.quantity}
          onIncrease={() => increaseQty(item.id)}
          onDecrease={() => decreaseQty(item.id)}
        />
        <p className="text-sm font-bold text-stone-900 sm:mt-2">
          ${(item.price * item.quantity).toFixed(2)}
        </p>
      </div>
    </li>
  );
}
