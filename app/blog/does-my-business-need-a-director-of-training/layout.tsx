import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: { absolute: "Does My Business Need a Director of Training? | Eazy Recruitz" },
};

export default function RouteLayout({ children }: { children: ReactNode }) {
  return children;
}