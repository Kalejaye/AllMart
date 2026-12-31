"use client";

import { useSyncExternalStore } from "react";

const CART_STORAGE_KEY = "allmart_cart";
const CART_CHANGE_EVENT = "allmart-cart-change";

function subscribeToCart(callback) {
  window.addEventListener(CART_CHANGE_EVENT, callback);
  window.addEventListener("storage", callback);

  return () => {
    window.removeEventListener(CART_CHANGE_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function getCartSnapshot() {
  return localStorage.getItem(CART_STORAGE_KEY) || "[]";
}

function getServerCartSnapshot() {
  return "[]";
}

function notifyCartChanged() {
  window.dispatchEvent(new Event(CART_CHANGE_EVENT));
}

function getCart() {
  const cart = JSON.parse(getCartSnapshot());

  if (!Array.isArray(cart)) {
    throw new Error("Saved cart data must be an array.");
  }

  return cart;
}

export function useCart() {
  return JSON.parse(
    useSyncExternalStore(
      subscribeToCart,
      getCartSnapshot,
      getServerCartSnapshot,
    ),
  );
}

export function addToCart(product) {
  const cart = getCart();
  const existingProduct = cart.find((item) => item.id === product.id);

  if (existingProduct) {
    existingProduct.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  notifyCartChanged();
}

export function clearCart() {
  localStorage.removeItem(CART_STORAGE_KEY);
  notifyCartChanged();
}
