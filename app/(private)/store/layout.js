"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import StoreNavbar from "../../../components/StoreNavbar";

export default function StoreLayout({ children }) {
  const router = useRouter();

  useEffect(() => {
    if (localStorage.getItem("allmart_demo_signed_in") !== "true") {
      router.replace("/login");
    }
  }, [router]);

  return (
    <>
      <StoreNavbar />
      {children}
    </>
  );
}
