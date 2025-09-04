import React from "react";

export default function ProductList({ products, addToCart }) {
  return (
    <div className="grid grid-cols-8 gap-4">
      {products.map((product) => (
        <div
          key={product.id}
          className="border rounded-lg shadow p-3 flex flex-col"
        >
          <img
            src={product.thumbnail}
            alt={product.title}
            className="h-32 object-cover mb-2 rounded"
          />
          <h2 className="font-bold">{product.title}</h2>
          <p className="text-sm text-gray-500">${product.price}</p>
          <button
            onClick={() => addToCart(product)}
            className="mt-auto bg-blue-500 hover:bg-blue-600 text-white
             px-9 py-10 rounded"
          >
            Tambah ke Keranjang
          </button>
        </div>
      ))}
    </div>
  );
}
