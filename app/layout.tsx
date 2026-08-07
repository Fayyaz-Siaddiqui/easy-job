import type { Metadata } from "next";
import { Nunito_Sans, Mulish } from "next/font/google";

import "@/public/assets/css/bootstrap.css";
import "@/public/assets/css/style.css";
import "@/public/assets/css/responsive.css";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/autoplay";
import 'swiper/css/effect-fade'

const nunitoSans = Nunito_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const muli = Mulish({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Home | Eazy Recruitz",
    template: "%s | Eazy Recruitz",
  },
  description: "Recruitment, staffing, and workforce solutions from Eazy Recruitz.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${nunitoSans.className} ${muli.className}`}>
        {children}
      </body>
    </html>
  );
}
