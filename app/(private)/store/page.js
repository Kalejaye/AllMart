"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function StorePage() {
  const router = useRouter();

  useEffect(() => {
    if (localStorage.getItem("allmart_demo_signed_in") !== "true") {
      router.replace("/login");
    }
  }, [router]);

  return (
    <main className="flex-1 px-4 py-16 sm:px-8">
      <div className="mx-auto max-w-7xl rounded-2xl bg-orange-950 p-8 text-white sm:p-12">
        <p className="text-sm font-semibold uppercase text-orange-200">AllMart Store</p>
        <h1 className="mt-3 text-4xl font-bold">Welcome to AllMart</h1>
        <p className="mt-4 text-orange-100">You are signed in to the store.</p>
        <button
          type="button"
          onClick={() => {
            localStorage.removeItem("allmart_demo_signed_in");
            router.replace("/login");
          }}
          className="mt-6 rounded-full bg-black px-6 py-3 font-semibold text-white hover:bg-orange-700"
        >
          Sign out
        </button>
      </div>
    </main>
  );
}
