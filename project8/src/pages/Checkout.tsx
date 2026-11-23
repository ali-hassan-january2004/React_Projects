import { useState } from "react";
import type { FormEvent } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../hooks/useCart";
import { useAuth } from "../hooks/useAuth";
import CartSummary from "../components/cart/CartSummary";

export default function Checkout() {
  const { items, totalPrice, clearCart } = useCart();
  const { user } = useAuth();

  const [name, setName] = useState(user ? `${user.firstName} ${user.lastName}` : "");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [orderTotal, setOrderTotal] = useState<number | null>(null);

  if (orderTotal !== null) {
    return (
      <section className="mx-auto max-w-xl rounded-3xl border border-stone-200/80 bg-white px-6 py-14 text-center shadow-sm sm:px-12">
        <span
          className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-emerald-50 text-3xl text-emerald-800"
          aria-hidden="true"
        >
          ✓
        </span>
        <p className="mt-6 text-xs font-bold uppercase tracking-[0.18em] text-emerald-800">
          All set
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-stone-950">
          Order placed
        </h1>
        <p className="mt-3 text-stone-600">
          Thank you, {name}. Your total was ${orderTotal.toFixed(2)}.
        </p>
        <Link
          to="/"
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-emerald-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800"
        >
          Continue shopping <span aria-hidden="true">→</span>
        </Link>
      </section>
    );
  }

  if (items.length === 0) {
    return (
      <section className="mx-auto max-w-xl rounded-3xl border border-stone-200/80 bg-white px-6 py-14 text-center shadow-sm">
        <h1 className="text-2xl font-semibold tracking-tight text-stone-950">
          Your bag is waiting
        </h1>
        <p className="mt-2 text-stone-500">
          Add something to your cart before checking out.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-emerald-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800"
        >
          Browse the collection <span aria-hidden="true">→</span>
        </Link>
      </section>
    );
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const shipping = totalPrice > 100 ? 0 : 9.99;
    setOrderTotal(totalPrice + shipping);
    clearCart();
  }

  const input =
    "mt-2 w-full rounded-xl border border-stone-200 bg-stone-50 px-4 py-3 outline-none transition focus:border-emerald-700 focus:bg-white focus:ring-4 focus:ring-emerald-900/10";

  return (
    <section>
      <div className="mb-7">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-800">
          Almost there
        </p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight text-stone-950">
          Checkout
        </h1>
        <p className="mt-2 text-sm text-stone-500">
          Your details are only used to prepare this demo order.
        </p>
      </div>
      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <form id="checkout-form" onSubmit={handleSubmit} className="space-y-5 rounded-2xl border border-stone-200/80 bg-white p-5 shadow-sm sm:p-7">
          <label className="block text-sm font-medium">
            Full name
            <input className={input} value={name} onChange={(e) => setName(e.target.value)} required />
          </label>
          <label className="block text-sm font-medium">
            Street address
            <input className={input} value={address} onChange={(e) => setAddress(e.target.value)} required />
          </label>
          <label className="block text-sm font-medium">
            City
            <input className={input} value={city} onChange={(e) => setCity(e.target.value)} required />
          </label>
        </form>

        <CartSummary>
          <button
            type="submit"
            form="checkout-form"
            className="w-full rounded-xl bg-emerald-950 px-4 py-3.5 font-semibold text-white transition hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
          >
            Place your order <span aria-hidden="true">→</span>
          </button>
        </CartSummary>
      </div>
    </section>
  );
}
