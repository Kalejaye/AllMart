"use client";

import Image from "next/image";
import { vendors } from "../constants/mockData";
import { addToCart } from "../context/cart";
import Button from "./button";

function formatPrice(price) {
  return `NGN ${price.toLocaleString("en-NG")}`;
}

export default function AllProducts() {
  function handleAddToCart(product) {
    addToCart(product);
    window.alert("Added to cart");
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-8">
      <h1 className="mb-6 text-2xl font-semibold text-white">
        All products
      </h1>
      {vendors.map((vendor) => (
        <section className="mb-8 last:mb-0" key={vendor.id}>
          <h2 className="mb-3 font-semibold text-stone-700">{vendor.name}</h2>
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {vendor.products.map((product) => {
              const cartProduct = { ...product, vendor: vendor.name };

              return (
                <article
                  className="rounded-lg border border-stone-200 bg-white p-4"
                  key={product.id}
                >
                  <Image
                    alt={product.name}
                    className="mb-3 h-40 w-full rounded-md object-cover"
                    src={product.image}
                  />
                  <h3 className="font-semibold text-stone-900">
                    {product.name}
                  </h3>
                  <p className="mt-3 font-semibold text-orange-950">
                    {formatPrice(product.price)}
                  </p>
                  <Button
                    className="mt-4 w-full rounded-md bg-orange-950 px-4 py-2 font-semibold text-white hover:bg-orange-700"
                    onClick={() => handleAddToCart(cartProduct)}
                    type="button"
                  >
                    Add to cart
                  </Button>
                </article>
              );
            })}
          </div>
        </section>
      ))}
    </section>
  );
}
