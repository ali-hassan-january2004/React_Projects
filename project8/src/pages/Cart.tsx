import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../hooks/useCart";
import CartItemRow from "../components/cart/CartItemRow";
import CartSummary from "../components/cart/CartSummary";

export default function Cart() {
  const { items, clearCart } = useCart();
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <section className="mx-auto max-w-xl rounded-3xl border border-stone-200/80 bg-white px-6 py-16 text-center shadow-sm sm:px-12">
        <span
          className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-emerald-50 text-3xl text-emerald-900"
          aria-hidden="true"
        >
          ♡
        </span>
        <p className="mt-6 text-xs font-bold uppercase tracking-[0.18em] text-emerald-800">
          Your bag
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-stone-950">
          A little room for something good.
        </h1>
        <p className="mt-3 text-stone-500">
          Your cart is empty. Explore the collection and find something you love.
        </p>
        <Link
          to="/"
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-emerald-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800"
        >
          Browse the collection <span aria-hidden="true">→</span>
        </Link>
      </section>
    );
  }

  return (
    <section>
      <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-800">
            Almost yours
          </p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight text-stone-950">
            Your bag
          </h1>
        </div>
        <button
          onClick={clearCart}
          className="rounded-full px-3 py-2 text-sm font-medium text-stone-500 transition hover:bg-red-50 hover:text-red-700"
        >
          Clear bag
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <ul className="rounded-2xl border border-stone-200/80 bg-white px-4 shadow-sm sm:px-6">
          {items.map((item) => (
            <CartItemRow key={item.id} item={item} />
          ))}
        </ul>
        <CartSummary>
          <button
            onClick={() => navigate("/checkout")}
            className="w-full rounded-xl bg-emerald-950 px-4 py-3 font-semibold text-white transition hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
          >
            Continue to checkout <span aria-hidden="true">→</span>
          </button>
        </CartSummary>
      </div>
    </section>
  );
}
