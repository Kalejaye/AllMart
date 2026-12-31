"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import Button from "../../../components/button";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  return (
    <main className="flex flex-1 items-center justify-center px-4 py-16">
      <form
        onSubmit={(event) => {
          event.preventDefault();
          if (email.trim().toLowerCase() !== "demo@allmart.test") {
            setError("Use demo@allmart.test to sign in.");
            return;
          }
          localStorage.setItem("allmart_demo_signed_in", "true");
          router.push("/store");
        }}
        className="w-full max-w-md rounded-2xl border border-orange-100 bg-white p-8 shadow-lg"
      >
        <h1 className="text-3xl font-bold text-orange-950">Sign in</h1>
        <p className="mt-3 text-stone-600">
          Enter your email to continue to the AllMart store.
        </p>

        <label className="mt-6 block font-semibold text-stone-800" htmlFor="email">
          Email
        </label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            setError("");
          }}
          className="mt-2 w-full rounded-lg border text-black border-stone-300 px-4 py-3 outline-none focus:border-orange-700"
        />

        {error && <p className="mt-3 text-sm text-red-600">{error}</p>}

        <Button
          type="submit"
          className="mt-6 w-full rounded-full bg-orange-950 px-6 py-3 font-semibold text-white hover:bg-orange-700"
        >
          Sign in
        </Button>
      </form>
    </main>
  );
}
