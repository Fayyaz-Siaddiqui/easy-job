import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: { absolute: "What are the 2020 Staffing Trends in USA | Eazy Recruitz" },
};

export default function RouteLayout({ children }: { children: ReactNode }) {
  return children;
}