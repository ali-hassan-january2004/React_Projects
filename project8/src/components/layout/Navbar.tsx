import { Link, NavLink } from "react-router-dom";
import { useCart } from "../../hooks/useCart";
import { useAuth } from "../../hooks/useAuth";

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `rounded-full px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 ${
    isActive
      ? "bg-emerald-50 text-emerald-900"
      : "text-stone-600 hover:bg-stone-100 hover:text-stone-950"
  }`;

export default function Navbar() {
  const { totalItems } = useCart();
  const { user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-30 border-b border-stone-200/80 bg-white/90 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link to="/" className="group flex items-center gap-2.5">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-emerald-950 text-base font-bold text-white shadow-sm transition-transform group-hover:-rotate-3 sm:h-10 sm:w-10 sm:rounded-xl sm:text-lg">
            C
          </span>
          <span className="text-base font-bold tracking-tight text-stone-900 sm:text-lg">
            Cart<span className="text-emerald-800">Craft</span>
          </span>
        </Link>

        <div className="flex items-center gap-0.5 sm:gap-2">
          <NavLink to="/" end className={({ isActive }) => `${linkClass({ isActive })} hidden sm:inline-flex`}>
            Discover
          </NavLink>
          <NavLink to="/cart" className={({ isActive }) => `${linkClass({ isActive })} flex items-center gap-1 px-2 sm:gap-2 sm:px-3`}>
            <span>Cart</span>
            <span className="inline-flex min-w-5 items-center justify-center rounded-full bg-emerald-900 px-1.5 py-0.5 text-[11px] font-bold leading-none text-white">
              {totalItems > 99 ? "99+" : totalItems}
            </span>
          </NavLink>

          {user ? (
            <div className="ml-1 flex items-center gap-2 sm:ml-3 sm:gap-3">
              <span className="hidden text-sm text-stone-600 md:inline">
                Hello, <span className="font-semibold text-stone-900">{user.firstName}</span>
              </span>
              <button
                onClick={logout}
                className="rounded-full border border-stone-300 px-3 py-2 text-xs font-semibold text-stone-700 transition hover:border-stone-400 hover:bg-stone-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 sm:text-sm"
              >
                Sign out
              </button>
            </div>
          ) : (
            <NavLink
              to="/login"
              className={({ isActive }) =>
                `${linkClass({ isActive })} ml-0.5 border border-emerald-950 bg-emerald-950 px-3 text-xs text-white hover:bg-emerald-900 hover:text-white sm:ml-1 sm:px-4 sm:text-sm`
              }
            >
              Sign in
            </NavLink>
          )}
        </div>
      </nav>
    </header>
  );
}
