"use client";

import { useState, Suspense } from "react";
import { Navbar1 } from "@/components/ui/navbar";
import { FirstTimeLoader } from "@/components/MainLoader";
import Cursor from "@/components/Cursor";

export function ClientRoot({ children }: { readonly children: React.ReactNode }) {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      <Cursor />
      <Suspense fallback={null}>
        {isLoading && <FirstTimeLoader onComplete={() => setIsLoading(false)} />}
      </Suspense>
      {!isLoading && <Navbar1 />}
      {children}
    </>
  );
}
