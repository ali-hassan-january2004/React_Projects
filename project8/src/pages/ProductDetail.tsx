import { Link, useParams } from "react-router-dom";
import { useProduct } from "../hooks/useProducts";
import { useCart } from "../hooks/useCart";

export default function ProductDetail() {
  const { id } = useParams();
  const { product, loading, error } = useProduct(id);
  const { addItem } = useCart();

  if (loading) {
    return (
      <div className="grid animate-pulse gap-8 md:grid-cols-2">
        <div className="aspect-square rounded-3xl bg-stone-200/70" />
        <div className="space-y-4 py-4">
          <div className="h-4 w-24 rounded bg-stone-200" />
          <div className="h-10 w-3/4 rounded bg-stone-200" />
          <div className="h-5 w-1/3 rounded bg-stone-200" />
          <div className="h-28 rounded bg-stone-200" />
        </div>
      </div>
    );
  }
  if (error || !product) {
    return (
      <div className="mx-auto max-w-xl rounded-3xl border border-stone-200 bg-white px-6 py-12 text-center shadow-sm">
        <p className="text-lg font-semibold text-stone-900">
          {error ?? "Product not found"}
        </p>
        <Link to="/" className="mt-4 inline-block font-semibold text-emerald-800 hover:underline">
          Back to the collection
        </Link>
      </div>
    );
  }

  return (
    <section>
      <Link to="/" className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-stone-500 transition hover:text-emerald-800">
        <span aria-hidden="true">←</span> Collection
      </Link>
      <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-14">
        <div className="relative grid aspect-square place-items-center overflow-hidden rounded-[2rem] border border-stone-200/70 bg-[#f1f0ea] p-8">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/70" />
          <img
            src={product.images[0] ?? product.thumbnail}
            alt={product.title}
            className="relative h-full w-full object-contain drop-shadow-sm"
          />
          <span className="absolute bottom-5 left-5 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold capitalize text-stone-700 shadow-sm backdrop-blur">
            {product.category}
          </span>
        </div>
        <div className="py-1 lg:py-6">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-800">
            A CartCraft find
          </p>
          <h1 className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-stone-950 sm:text-4xl">
            {product.title}
          </h1>
          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-stone-500">
            <span className="inline-flex items-center gap-1.5 font-medium text-stone-700">
              <span className="text-amber-500" aria-hidden="true">★</span>
              {product.rating.toFixed(1)} rating
            </span>
            <span className="h-1 w-1 rounded-full bg-stone-300" />
            <span>{product.stock > 0 ? `${product.stock} in stock` : "Currently unavailable"}</span>
          </div>
          <p className="mt-6 text-3xl font-bold tracking-tight text-stone-950">
            ${product.price.toFixed(2)}
          </p>
          <p className="mt-5 max-w-prose leading-7 text-stone-600">{product.description}</p>
          <button
            onClick={() =>
              addItem({
                id: product.id,
                title: product.title,
                price: product.price,
                thumbnail: product.thumbnail,
              })
            }
            disabled={product.stock <= 0}
            className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-950 px-6 py-4 font-semibold text-white transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:bg-stone-300 sm:w-auto sm:min-w-64"
          >
            {product.stock > 0 ? "Add to bag" : "Out of stock"}
            {product.stock > 0 && <span aria-hidden="true">+</span>}
          </button>
          <p className="mt-4 text-xs text-stone-500">A considered pick, ready for your everyday.</p>
        </div>
      </div>
    </section>
  );
}
