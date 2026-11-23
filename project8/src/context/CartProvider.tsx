import { useEffect, useMemo, useReducer } from "react";
import type { ReactNode } from "react";
import { CartContext } from "./cart-context";
import { cartReducer, initialCartState } from "../reducers/cartReducer";
import type { CartContextValue, CartItem, CartState } from "../types/cart";

const STORAGE_KEY = "shopping-cart";

function isCartItem(value: unknown): value is CartItem {
  if (typeof value !== "object" || value === null) return false;

  const item = value as Record<string, unknown>;
  return (
    typeof item.id === "number" &&
    Number.isFinite(item.id) &&
    typeof item.title === "string" &&
    typeof item.price === "number" &&
    Number.isFinite(item.price) &&
    typeof item.thumbnail === "string" &&
    typeof item.quantity === "number" &&
    Number.isInteger(item.quantity) &&
    item.quantity > 0
  );
}

function loadCart(): CartState {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return initialCartState;
    const items: unknown = JSON.parse(saved);
    return Array.isArray(items)
      ? { items: items.filter(isCartItem) }
      : initialCartState;
  } catch {
    return initialCartState;
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  // Third argument = lazy initializer: reads localStorage once, on first render
  const [state, dispatch] = useReducer(cartReducer, initialCartState, loadCart);

  // Save global state whenever the cart changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items));
    } catch {
      // storage full or blocked: the cart still works in memory
    }
  }, [state.items]);

  const value = useMemo<CartContextValue>(() => {
    const totalItems = state.items.reduce((sum, i) => sum + i.quantity, 0);
    const totalPrice = state.items.reduce(
      (sum, i) => sum + i.price * i.quantity,
      0
    );
    return {
      items: state.items,
      totalItems,
      totalPrice,
      addItem: (product) => dispatch({ type: "ADD_ITEM", payload: product }),
      removeItem: (id) => dispatch({ type: "REMOVE_ITEM", payload: { id } }),
      increaseQty: (id) => dispatch({ type: "INCREASE_QTY", payload: { id } }),
      decreaseQty: (id) => dispatch({ type: "DECREASE_QTY", payload: { id } }),
      clearCart: () => dispatch({ type: "CLEAR_CART" }),
    };
  }, [state.items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
