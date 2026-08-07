"use client";
import { useEffect, useState } from "react";

export default function Preloader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const handleLoad = () => setLoading(false);
    
    // Hide preloader when window is fully loaded
    if (document.readyState === "complete") {
      setLoading(false);
    } else {
      window.addEventListener("load", handleLoad);
      return () => window.removeEventListener("load", handleLoad);
    }
  }, []);

  if (!loading) return null;

  return (
    <div className="loader-wrap">
      <div className="preloader">
          <div id="handle-preloader" className="handle-preloader">
              <div className="animation-preloader">
                  <div className="load-inner">
                      <div className="spinner"></div>
                      <div className="txt-loading">
                          <span data-text-preloader="e" className="letters-loading">
                              e
                          </span>
                          <span data-text-preloader="a" className="letters-loading">
                              a
                          </span>
                          <span data-text-preloader="z" className="letters-loading">
                              z
                          </span>
                          <span data-text-preloader="y" className="letters-loading">
                              y
                          </span>
                          <span data-text-preloader="r" className="letters-loading">
                              r
                          </span>
                          <span data-text-preloader="e" className="letters-loading">
                              e
                          </span>
                          <span data-text-preloader="c" className="letters-loading">
                              c
                          </span>
                          <span data-text-preloader="r" className="letters-loading">
                              r
                          </span>
                          <span data-text-preloader="u" className="letters-loading">
                              u
                          </span>
                          <span data-text-preloader="i" className="letters-loading">
                              i
                          </span>
                          <span data-text-preloader="t" className="letters-loading">
                              t
                          </span>
                          <span data-text-preloader="z" className="letters-loading">
                              z
                          </span>
                      </div>
                  </div>
              </div>  
          </div>
      </div>
  </div>
  );
}
