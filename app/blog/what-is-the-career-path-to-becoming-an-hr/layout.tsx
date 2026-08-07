import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: { absolute: "What Is the Career Path to Becoming an HR? | Eazy Recruitz" },
};

export default function RouteLayout({ children }: { children: ReactNode }) {
  return children;
}