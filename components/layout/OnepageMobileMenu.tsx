"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

type MobileMenuProps = {
  isSidebar: boolean;
  handleMobileMenu: () => void;
};

export default function OnepageMobileMenu({ handleMobileMenu, isSidebar }: MobileMenuProps) {
  const [current, setCurrent] = useState<string>("");

  // Track current section for highlighting
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["#about", "#project", "#service", "#testimonial", "#news"];
      let currentSection = "";
      sections.forEach((id) => {
        const section = document.querySelector(id);
        if (section) {
          const rect = section.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom >= 120) {
            currentSection = id;
          }
        }
      });
      setCurrent(currentSection);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <div className={`mobile-menu ${isSidebar ? "active" : ""}`}>
        <div className="menu-backdrop" onClick={handleMobileMenu} />
        <div className="close-btn" onClick={handleMobileMenu}>
          <span className="fas fa-times" />
        </div>

        <nav className="menu-box">
          {/* Logo */}
          <div className="nav-logo">
            <Link href="/">
              <Image
                src="/assets/images/logo.png"
                alt="Logo Image"
                width={161}
                height={44}
                priority
              />
            </Link>
          </div>

          <div className="menu-outer">
            <ul className="navigation clearfix">
              <li>
                <Link href="/" onClick={handleMobileMenu}>Home</Link>
              </li>

              {/* ONEPAGE LINKS */}
              <li className={current === "#about" ? "current" : ""}>
                <Link href="#about" onClick={handleMobileMenu}>About</Link>
              </li>
              <li className={current === "#project" ? "current" : ""}>
                <Link href="#project" onClick={handleMobileMenu}>Project</Link>
              </li>
              <li className={current === "#service" ? "current" : ""}>
                <Link href="#service" onClick={handleMobileMenu}>Services</Link>
              </li>
              <li className={current === "#testimonial" ? "current" : ""}>
                <Link href="#testimonial" onClick={handleMobileMenu}>Testimonials</Link>
              </li>
              <li className={current === "#news" ? "current" : ""}>
                <Link href="#news" onClick={handleMobileMenu}>News</Link>
              </li>
            </ul>
          </div>

          {/* CONTACT INFO */}
          <div className="contact-info">
            <h4>Contact Info</h4>
            <ul>
              <li>Chicago 12, Melbourne City, USA</li>
              <li><Link href="tel:+8801682648101">+88 01682648101</Link></li>
              <li><Link href="mailto:info@example.com">info@example.com</Link></li>
            </ul>
          </div>

          {/* SOCIAL LINKS */}
          <div className="social-links">
            <ul className="clearfix">
              <li><Link href="#"><span className="fab fa-twitter" /></Link></li>
              <li><Link href="#"><span className="fab fa-facebook-square" /></Link></li>
              <li><Link href="#"><span className="fab fa-pinterest-p" /></Link></li>
              <li><Link href="#"><span className="fab fa-instagram" /></Link></li>
              <li><Link href="#"><span className="fab fa-youtube" /></Link></li>
            </ul>
          </div>
        </nav>
      </div>

      {/* OVERLAY */}
      <div className={`nav-overlay ${isSidebar ? "active" : ""}`} onClick={handleMobileMenu} />
    </>
  );
}
