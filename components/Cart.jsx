import React from "react";

export default function Cart({ cart, total, updateQty }) {
  return (
    <div className="p-1 border-t bg-gray-50">
      <h2 className="text-lg font-bold mb-2">Keranjang</h2>
      {cart.length === 0 ? (
        <p>Keranjang kosong</p>
      ) : (
        <div className="space-y-2">
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex justify-between items-center bg-white text-black p-2 rounded shadow"
            >
              <span>
                {item.title} x {item.qty}
              </span>
              <div className="flex gap-2">
                <button
                  className="bg-gray-300 px-2 rounded"
                  onClick={() => updateQty(item.id, item.qty - 1)}
                >
                  -
                </button>
                <button
                  className="bg-gray-300 px-2 rounded"
                  onClick={() => updateQty(item.id, item.qty + 1)}
                >
                  +
                </button>
              </div>
            </div>
          ))}
          <div className="font-bold text-right">Total: ${total}</div>
        </div>
      )}
    </div>
  );
}
