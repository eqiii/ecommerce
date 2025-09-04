import { useReducer, useMemo, useOptimistic } from "react";
import { useFetchAdvanced } from "./hooks/useFetchAdvanced";
import { usePrevious } from "./hooks/usePrevious";
import ProductList from "./components/Productlist";
import Cart from "./components/Cart";
import React from "react";

const cartReducer = (state, action) => {
  switch (action.type) {
    case "ADD": {
      const exist = state.find((i) => i.id === action.product.id);
      if (exist) {
        return state.map((i) =>
          i.id === action.product.id ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...state, { ...action.product, qty: 1 }];
    }

    case "UPDATE_QTY": {
      return state
        .map((i) =>
          i.id === action.id ? { ...i, qty: Math.max(action.qty, 0) } : i
        )
        .filter((i) => i.qty > 0);
    }

    default:
      return state;
  }
};


export default function App() {
  const { data: products, loading, error } = useFetchAdvanced(
  "https://dummyjson.com/products?limit=100"
);

  const [cart, dispatch] = useReducer(cartReducer, []);
  const [optimisticCart, addOptimisticCart] = useOptimistic(cart);
  const prevCart = usePrevious(cart);

  const total = useMemo(
    () =>
      cart.reduce((sum, item) => sum + item.price * item.qty, 0).toFixed(2),
    [cart]
  );

  const addToCart = (product) => {
    addOptimisticCart([...cart, { ...product, qty: 1 }]);
    setTimeout(() => dispatch({ type: "ADD", product }), 500);
  };

  const updateQty = (id, qty) => {
    addOptimisticCart(
      cart.map((i) => (i.id === id ? { ...i, qty: Math.max(qty, 0) } : i))
    );
    setTimeout(() => dispatch({ type: "UPDATE_QTY", id, qty }), 500);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-blue-600 text-white p-4 px-100 text-center font-bold">
        🛒 Mini E-Commerce
      </header>

      <main className="flex-1">
        {loading && <p className="p-4">Loading...</p>}
        {error && <p className="p-4 text-red-500">{error}</p>}
        {!loading && !error && (
          <ProductList products={products} addToCart={addToCart} />
        )}
      </main>

   

      <Cart cart={optimisticCart} total={total} updateQty={updateQty} />

      <footer className="bg-gray-800 text-white p-4 text-center text-sm">
        Transaksi terakhir:{" "}
        {prevCart ? `${prevCart.length} item` : "Belum ada"}
      </footer>
    </div>

  
  );
  
}

