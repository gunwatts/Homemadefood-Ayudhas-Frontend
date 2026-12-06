import type { Metadata } from "next";
import type { ReactNode } from "react";

// /product/?slug=… is a client-rendered fallback for products added after the last build.
// Keep it out of Google: the real page /products/<slug>/ is created by the next daily build.
export const metadata: Metadata = { robots: { index: false, follow: true } };

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
