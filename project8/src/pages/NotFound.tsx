import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="py-16 text-center">
      <h1 className="text-3xl font-bold">Page not found</h1>
      <p className="mt-2 text-stone-500">That address doesn't match any page.</p>
      <Link to="/" className="mt-4 inline-block text-teal-700 hover:underline">
        Back to shop
      </Link>
    </section>
  );
}
