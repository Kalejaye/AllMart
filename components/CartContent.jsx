"use client";

import Link from "next/link";
import { clearCart, useCart } from "../context/cart";
import Button from "./button";

function formatPrice(price) {
  return `NGN ${price.toLocaleString("en-NG")}`;
}

export default function CartContent() {
  const cartItems = useCart();
  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  return (
    <main className="flex-1 px-4 py-16 sm:px-8">
      <section className="mx-auto max-w-3xl rounded-2xl bg-orange-50 p-8 sm:p-12">
        <h1 className="text-3xl font-bold text-orange-950">Your cart</h1>
        {cartItems.length === 0 ? (
          <p className="mt-4 text-stone-700">Your cart is empty.</p>
        ) : (
          <>
            <ul className="mt-6 divide-y divide-orange-200">
              {cartItems.map((item) => (
                <li
                  className="flex items-start justify-between gap-4 py-4 text-left"
                  key={item.id}
                >
                  <div>
                    <h2 className="font-semibold text-stone-900">{item.name}</h2>
                    <p className="mt-1 text-sm text-stone-600">
                      {item.vendor} · Quantity: {item.quantity}
                    </p>
                  </div>
                  <p className="whitespace-nowrap font-semibold text-orange-950">
                    {formatPrice(item.price * item.quantity)}
                  </p>
                </li>
              ))}
            </ul>
            <p className="mt-5 border-t border-orange-200 pt-5 text-right text-lg font-bold text-orange-950">
              Subtotal: {formatPrice(subtotal)}
            </p>
            <Button
              className="mt-5 rounded-full border mx-4 border-orange-950 px-6 py-2 font-semibold text-orange-950 hover:bg-orange-100"
              onClick={clearCart}
              type="button"
            >
              Clear cart
            </Button>
          </>
        )}
        <Link
          className="mt-6 inline-block rounded-full bg-orange-950 px-6 py-3 font-semibold text-white hover:bg-orange-700"
          href="/store"
        >
          Continue shopping
        </Link>
      </section>
    </main>
  );
}
