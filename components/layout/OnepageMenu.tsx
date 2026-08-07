"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const sections = ["#about", "#project", "#service", "#testimonial", "#news"];

export default function OnepageMenu() {
  const [current, setCurrent] = useState("#/");

  useEffect(() => {
    // Enable smooth scroll globally
    document.documentElement.style.scrollBehavior = "smooth";

    const handleScroll = () => {
      const scrollPos = window.scrollY + 100; // offset for early activation

      for (const section of sections) {
        const el = document.querySelector(section);
        if (el) {
          const offsetTop = el.getBoundingClientRect().top + window.scrollY;
          const offsetBottom = offsetTop + el.clientHeight;

          if (scrollPos >= offsetTop && scrollPos < offsetBottom) {
            setCurrent(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Run once on mount

    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.documentElement.style.scrollBehavior = ""; // cleanup
    };
  }, []);

  // Smooth scroll without reloading page
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.querySelector(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <ul className="navigation clearfix">
      <li><Link href="/">Home</Link></li>

      {sections.map((section) => (
        <li key={section} className={current === section ? "current" : ""}>
          <a href={section} onClick={(e) => handleClick(e, section)}>
            {section.replace("#", "").charAt(0).toUpperCase() +
              section.replace("#", "").slice(1)}
          </a>
        </li>
      ))}
    </ul>
  );
}
