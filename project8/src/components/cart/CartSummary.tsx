import type { ReactNode } from "react";
import { useCart } from "../../hooks/useCart";

export default function CartSummary({ children }: { children?: ReactNode }) {
  const { totalItems, totalPrice } = useCart();
  const shipping = totalPrice > 100 || totalPrice === 0 ? 0 : 9.99;

  return (
    <aside className="h-fit rounded-2xl border border-stone-200/80 bg-white p-5 shadow-sm sm:p-6">
      <h2 className="text-lg font-bold tracking-tight text-stone-950">Order summary</h2>
      <p className="mt-1 text-sm text-stone-500">
        {totalItems} {totalItems === 1 ? "item" : "items"} in your bag
      </p>
      <dl className="mt-6 space-y-4 text-sm">
        <div className="flex justify-between text-stone-600">
          <dt>Subtotal</dt>
          <dd className="font-medium text-stone-900">${totalPrice.toFixed(2)}</dd>
        </div>
        <div className="flex justify-between text-stone-600">
          <dt>Shipping</dt>
          <dd className="font-medium text-stone-900">
            {shipping === 0 ? <span className="text-emerald-800">Free</span> : `$${shipping.toFixed(2)}`}
          </dd>
        </div>
        <div className="flex justify-between border-t border-dashed border-stone-200 pt-4 text-base font-bold">
          <dt>Total</dt>
          <dd>${(totalPrice + shipping).toFixed(2)}</dd>
        </div>
      </dl>
      {shipping > 0 && (
        <p className="mt-4 rounded-xl bg-emerald-50 px-3 py-2.5 text-xs leading-5 text-emerald-900">
          Add ${(100 - totalPrice).toFixed(2)} more for free shipping.
        </p>
      )}
      {children && <div className="mt-6">{children}</div>}
    </aside>
  );
}
