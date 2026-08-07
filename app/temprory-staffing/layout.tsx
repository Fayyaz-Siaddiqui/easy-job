import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: { absolute: "Temporary Staffing | Eazy Recruitz" },
};

export default function RouteLayout({ children }: { children: ReactNode }) {
  return children;
}