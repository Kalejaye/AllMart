"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import Button from "./button";

const navLinks = [
  { name: "All", href: "/store" },
  { name: "Electronics", href: "/store/electronics" },
  { name: "Fashion", href: "/store/fashion" },
  { name: "Order history", href: "/store/orderHistory" },
];

export default function StoreNavbar() {
  const router = useRouter();
  const pathname = usePathname();

  function handleSignOut() {
    localStorage.removeItem("allmart_demo_signed_in");
    router.replace("/login");
  }

  return (
    <header className="sticky top-0 z-50 bg-orange-950 px-4 py-3 text-white">
      <div className="mx-auto grid max-w-7xl grid-cols-[1fr_auto_1fr] items-center">
        <Link className="text-3xl font-bold" href="/">
          AllMart
        </Link>

        <nav className="flex items-center gap-4 text-sm sm:gap-8 sm:text-lg">
          {navLinks.map((nav) => (
            <Link
              aria-current={pathname === nav.href ? "page" : undefined}
              className={`whitespace-nowrap transition-colors ${
                pathname === nav.href
                  ? "font-semibold text-orange-300"
                  : "hover:text-orange-300"
              }`}
              href={nav.href}
              key={nav.name}
            >
              {nav.name}
            </Link>
          ))}
        </nav>

        <div className="flex items-center justify-self-end gap-3 sm:gap-6">
          <Link
            className="whitespace-nowrap font-semibold hover:text-orange-900"
            href="/store/cart"
          >
            Cart
          </Link>
          <Button
            className="whitespace-nowrap font-semibold hover:text-orange-300"
            onClick={handleSignOut}
            type="button"
          >
            Sign out
          </Button>
        </div>
      </div>
    </header>
  );
}
