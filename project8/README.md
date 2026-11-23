# Project 8: Shopping Cart Application

A multi-page shopping app where the cart works on every page, with login and a protected checkout. Built to practice **global state** in React with the Context API and `useReducer`, without any external state library.

## Features

- Browse products from the [DummyJSON](https://dummyjson.com) API, with search
- Product detail page
- Add to cart from any page; the cart count in the navbar updates instantly
- Increase, decrease and remove items; clear the whole cart
- Order summary with item count, shipping and total
- Login with the DummyJSON auth endpoint
- Protected checkout: logged-out users are sent to login, then back to checkout
- Cart and login persist after a page refresh (`localStorage`)
- Loading, error and empty states; 404 page

## What I Learned

| Concept | Where it is used |
|---|---|
| Prop drilling problem | Why the Navbar, product cards and cart page can't all be fed by props |
| Context API + `useContext` | `cart-context.ts`, `auth-context.ts` |
| Context Provider pattern | `CartProvider.tsx`, `AuthProvider.tsx`, wrapped around the app in `main.tsx` |
| `useReducer` | `reducers/cartReducer.ts` |
| Actions and `dispatch` | `ADD_ITEM`, `REMOVE_ITEM`, `INCREASE_QTY`, `DECREASE_QTY`, `CLEAR_CART` |
| Context + `useReducer` together | `CartProvider` shares state and action functions through context |
| Global vs local state | Global: cart, logged-in user. Local: search text, checkout form fields |
| Custom hooks for context | `useCart`, `useAuth` |
| Saving global state | `localStorage` load (lazy initializer) and save (`useEffect`) in the providers |

## Tech Stack

- React + TypeScript (Vite)
- React Router
- Tailwind CSS
- DummyJSON REST API

## Getting Started

```bash
cd project8
npm install
npm run dev
```

Demo login: username `emilys`, password `emilyspass`

## Project Structure

```
project8-shopping-cart/
├── src/
│   ├── types/            # product, cart and auth types
│   ├── reducers/         # cartReducer.ts
│   ├── context/          # cart and auth contexts + providers
│   ├── hooks/            # useCart, useAuth, useProducts
│   ├── components/
│   │   ├── layout/       # Navbar, Layout, ProtectedRoute
│   │   ├── products/     # ProductCard, ProductGrid
│   │   └── cart/         # CartItemRow, CartSummary, QuantityControl
│   ├── pages/            # Home, ProductDetail, Cart, Login, Checkout, NotFound
│   ├── App.tsx           # routes
│   └── main.tsx          # providers wrap the app here
└── vite.config.ts
```

## Routes

| Route | Page | Access |
|---|---|---|
| `/` | Product list | Public |
| `/product/:id` | Product detail | Public |
| `/cart` | Cart | Public |
| `/login` | Login | Public |
| `/checkout` | Checkout | Logged-in users only |
| `*` | 404 | Public |

## Ideas to Extend

- Coupon codes and a discount line in the summary
- Order history saved per user
- Category filter and sorting on the shop page
- Replace the mock checkout with a real payment flow