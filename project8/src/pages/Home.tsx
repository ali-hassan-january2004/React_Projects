import { useState } from "react";
import { useProducts } from "../hooks/useProducts";
import ProductGrid from "../components/products/ProductGrid";

export default function Home() {
  const { products, loading, error } = useProducts(30);
  const [query, setQuery] = useState("");

  const filtered = products.filter((p) =>
    p.title.toLowerCase().includes(query.trim().toLowerCase())
  );
  const featuredProduct =
    products.find((product) => product.category === "furniture") ?? products[0];

  return (
    <div className="space-y-12">
      <section className="relative isolate overflow-hidden rounded-[2rem] bg-emerald-950 px-6 py-10 text-white shadow-xl shadow-emerald-950/10 sm:px-10 sm:py-14 lg:px-14">
        <div className="absolute -right-24 -top-32 -z-10 h-96 w-96 rounded-full border-[48px] border-emerald-900/70" />
        <div className="absolute -bottom-36 right-1/4 -z-10 h-72 w-72 rounded-full bg-emerald-900/70 blur-3xl" />
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-emerald-100">
              <span className="h-1.5 w-1.5 rounded-full bg-lime-300" />
              The everyday edit
            </span>
            <h1 className="mt-6 max-w-xl text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              Make room for
              <span className="block text-emerald-200">good things.</span>
            </h1>
            <p className="mt-5 max-w-lg text-base leading-7 text-emerald-100/80 sm:text-lg">
              Thoughtful picks, everyday essentials, and little upgrades worth
              keeping — all in one place.
            </p>
            <a
              href="#products"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-emerald-950 shadow-lg shadow-black/10 transition hover:-translate-y-0.5 hover:bg-emerald-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Explore the collection
              <span aria-hidden="true">→</span>
            </a>
            <p className="mt-5 text-xs font-medium text-emerald-100/60">
              Easy browsing <span className="mx-2">·</span> Secure sign in{" "}
              <span className="mx-2">·</span> Simple checkout
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-sm">
            <div className="absolute -inset-4 rotate-3 rounded-[2rem] bg-emerald-800/60" />
            <div className="relative overflow-hidden rounded-[1.6rem] bg-[#f3f0e9] p-4 text-stone-900 shadow-2xl shadow-black/20">
              <div className="flex items-center justify-between px-2 pb-3 pt-1">
                <span className="text-xs font-bold uppercase tracking-[0.15em] text-stone-500">
                  A little inspiration
                </span>
                <span className="rounded-full bg-white px-2.5 py-1 text-xs font-bold text-emerald-900">
                  ✦ Curated
                </span>
              </div>
              <div className="grid h-52 place-items-center overflow-hidden rounded-2xl bg-white sm:h-60">
                {featuredProduct ? (
                  <img
                    src={featuredProduct.thumbnail}
                    alt={featuredProduct.title}
                    className="h-full w-full object-contain p-5"
                  />
                ) : (
                  <div className="h-36 w-36 rounded-full bg-gradient-to-br from-emerald-100 to-amber-100" />
                )}
              </div>
              <div className="flex items-end justify-between gap-3 px-2 pb-1 pt-4">
                <div className="min-w-0">
                  <p className="text-xs capitalize text-stone-500">
                    {featuredProduct?.category ?? "Your next favorite"}
                  </p>
                  <p className="mt-1 truncate font-semibold">
                    {featuredProduct?.title ?? "Good finds for every day"}
                  </p>
                </div>
                {featuredProduct && (
                  <span className="shrink-0 text-lg font-bold">
                    ${featuredProduct.price.toFixed(2)}
                  </span>
                )}
              </div>
            </div>
            <div className="absolute -bottom-5 -left-6 rounded-2xl border border-white/70 bg-white px-4 py-3 text-stone-900 shadow-xl">
              <p className="text-[10px] font-bold uppercase tracking-widest text-stone-400">
                Your kind of find
              </p>
              <p className="mt-1 text-sm font-semibold">A better everyday ✨</p>
            </div>
          </div>
        </div>
      </section>

      <section id="products" className="scroll-mt-28">
        <div className="mb-6 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-800">
              Find your next favorite
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-stone-950">
              The collection
            </h2>
            <p className="mt-1 text-sm text-stone-500">
              {loading ? "Gathering the good stuff…" : `${filtered.length} finds to explore`}
            </p>
          </div>
          <label className="relative block w-full sm:max-w-xs">
            <span className="sr-only">Search products</span>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400"
            >
              <circle cx="10.8" cy="10.8" r="6.8" stroke="currentColor" strokeWidth="1.8" />
              <path d="m16 16 4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search the collection"
              className="w-full rounded-full border border-stone-200 bg-white py-3 pl-10 pr-4 text-sm shadow-sm outline-none transition placeholder:text-stone-400 focus:border-emerald-700 focus:ring-4 focus:ring-emerald-900/10"
            />
          </label>
        </div>

      {loading && (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" aria-label="Loading products">
          {Array.from({ length: 8 }, (_, index) => (
            <div key={index} className="animate-pulse rounded-2xl bg-white p-3 shadow-sm">
              <div className="h-52 rounded-xl bg-stone-100" />
              <div className="mt-4 h-3 w-1/3 rounded bg-stone-100" />
              <div className="mt-3 h-4 w-3/4 rounded bg-stone-100" />
              <div className="mt-5 h-10 rounded-lg bg-stone-100" />
            </div>
          ))}
        </div>
      )}
      {error && (
        <p className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          Could not load products: {error}
        </p>
      )}
      {!loading && !error && filtered.length === 0 && (
        <div className="rounded-2xl border border-dashed border-stone-300 bg-white/70 px-6 py-12 text-center">
          <p className="font-semibold text-stone-800">No finds for “{query}” just yet.</p>
          <p className="mt-1 text-sm text-stone-500">Try another search to explore the collection.</p>
        </div>
      )}
      {!loading && !error && <ProductGrid products={filtered} />}
      </section>
    </div>
  );
}
