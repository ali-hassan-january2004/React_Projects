import { Link } from "react-router-dom";
import { useCart } from "../../hooks/useCart";
import type { Product } from "../../types/product";

export default function ProductCard({ product }: { product: Product }) {
  const { items, addItem } = useCart();
  const inCart = items.find((i) => i.id === product.id)?.quantity ?? 0;

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200/80 bg-white p-2.5 shadow-sm shadow-stone-900/[0.025] transition duration-300 hover:-translate-y-1 hover:border-stone-300 hover:shadow-xl hover:shadow-stone-900/[0.08]">
      <Link
        to={`/product/${product.id}`}
        className="relative grid h-52 place-items-center overflow-hidden rounded-xl bg-[#f3f2ed]"
      >
        <img
          src={product.thumbnail}
          alt={product.title}
          loading="lazy"
          className="h-full w-full object-contain p-5 transition duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-stone-600 shadow-sm backdrop-blur">
          {product.category}
        </span>
      </Link>

      <div className="flex flex-1 flex-col gap-2 px-2 pb-2 pt-4">
        <Link
          to={`/product/${product.id}`}
          className="line-clamp-2 min-h-12 font-semibold leading-6 text-stone-900 transition-colors hover:text-emerald-800"
        >
          {product.title}
        </Link>
        <div className="mt-auto flex items-center justify-between pt-2">
          <p className="text-lg font-bold tracking-tight text-stone-950">
            ${product.price.toFixed(2)}
          </p>
          <p className="flex items-center gap-1 text-xs font-medium text-stone-500">
            <span className="text-amber-500" aria-hidden="true">★</span>
            {product.rating.toFixed(1)}
          </p>
        </div>

        <button
          disabled={product.stock <= 0}
          onClick={() =>
            addItem({
              id: product.id,
              title: product.title,
              price: product.price,
              thumbnail: product.thumbnail,
            })
          }
          className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-950 px-3 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 disabled:cursor-not-allowed disabled:bg-stone-300"
        >
          <span>
            {product.stock <= 0
              ? "Out of stock"
              : inCart > 0
                ? `Add another · ${inCart} in cart`
                : "Add to cart"}
          </span>
          {product.stock > 0 && <span aria-hidden="true">+</span>}
        </button>
      </div>
    </article>
  );
}
