import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: { absolute: "Why Paying a Fair Salary is More Important? | Eazy Recruitz" },
};

export default function RouteLayout({ children }: { children: ReactNode }) {
  return children;
}