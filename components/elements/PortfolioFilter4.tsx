"use client";

import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

import Image from "next/image";
import Link from "next/link";
import Isotope from "isotope-layout";
import { useEffect, useRef, useState, useCallback } from "react";

interface PortfolioFilterProps {
  defaultFilter?: 4;
}

export default function PortfolioFilter4({}: PortfolioFilterProps) {

    const [open, setOpen] = useState(false);
    const [index, setIndex] = useState(0);

    // Collect all lightbox images in one array
    const slides = [
        { src: "/assets/images/project/project-34.jpg" },
        { src: "/assets/images/project/project-35.jpg" },
        { src: "/assets/images/project/project-36.jpg" },
        { src: "/assets/images/project/project-37.jpg" },
        { src: "/assets/images/project/project-38.jpg" },
        { src: "/assets/images/project/project-39.jpg" },
        { src: "/assets/images/project/project-40.jpg" },
        { src: "/assets/images/project/project-41.jpg" },
    ];

  const isotope = useRef<Isotope | null>(null);
  const [filterKey, setFilterKey] = useState("*");

  // Initialize Isotope
  useEffect(() => {
    const iso = new Isotope(".items-container", {
      itemSelector: ".masonry-item",
      percentPosition: true,
      masonry: { columnWidth: ".masonry-item" },
      transitionDuration: "0.75s",
    });
    isotope.current = iso;

    return () => iso.destroy();
  }, []);

  // Apply filter
  useEffect(() => {
    if (isotope.current) {
      isotope.current.arrange({
        filter: filterKey === "*" ? "*" : `.${filterKey}`,
      });
    }
  }, [filterKey]);

  const handleFilterKeyChange = useCallback(
    (key: string) => () => setFilterKey(key),
    []
  );

  const activeBtn = (value: string) => (value === filterKey ? "filter active" : "filter");

  return (
    <div className="outer-container">
        <div className="sortable-masonry">
            <div className="filters">
                <ul className="filter-tabs filter-btns centred clearfix">
                    <li className={activeBtn("*")} onClick={handleFilterKeyChange("*")}>View All</li>
                    <li className={activeBtn("consulting")} onClick={handleFilterKeyChange("consulting")}>Consulting</li>
                    <li className={activeBtn("market")} onClick={handleFilterKeyChange("market")}>Market</li>
                    <li className={activeBtn("presentation")} onClick={handleFilterKeyChange("presentation")}>Presentation</li>
                    <li className={activeBtn("recruitment")} onClick={handleFilterKeyChange("recruitment")}>Recruitment</li>
                    <li className={activeBtn("technology")} onClick={handleFilterKeyChange("technology")}>Technology</li>
                </ul>
            </div>

            <div className="items-container row clearfix">
                <div className="col-lg-3 col-md-6 col-sm-12 masonry-item small-column all presentation consulting market recruitment">
                    <div className="project-block-one">
                        <div className="inner-box">
                            <figure className="image-box">
                                <div className="pattern-layer">
                                    <div className="pattern-1" style={{ backgroundImage: "url(/assets/images/shape/pattern-16.png)" }}></div>
                                    <div className="pattern-2" style={{ backgroundImage: "url(/assets/images/shape/pattern-17.png)" }}></div>
                                </div>
                                <Image src="/assets/images/project/project-34.jpg" alt="Image" width={442} height={442} priority />
                            </figure>
                            <div className="content-box">
                                <div className="text">
                                    <span>@ Presentation</span>
                                    <h3><Link href="/portfolio-4">Helping Bigbasket <br />Scale Up</Link></h3>
                                </div>
                                <div onClick={() => { setIndex(0); setOpen(true); }} className="view-btn">
                                    <Link href="#">+</Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-3 col-md-6 col-sm-12 masonry-item small-column all consulting presentation technology">
                    <div className="project-block-one">
                        <div className="inner-box">
                            <figure className="image-box">
                                <div className="pattern-layer">
                                    <div className="pattern-1" style={{ backgroundImage: "url(/assets/images/shape/pattern-16.png)" }}></div>
                                    <div className="pattern-2" style={{ backgroundImage: "url(/assets/images/shape/pattern-17.png)" }}></div>
                                </div>
                                <Image src="/assets/images/project/project-35.jpg" alt="Image" width={442} height={442} priority />
                            </figure>
                            <div className="content-box">
                                <div className="text">
                                    <span>@ Presentation</span>
                                    <h3><Link href="/portfolio-4">Helping Bigbasket <br />Scale Up</Link></h3>
                                </div>
                                <div onClick={() => { setIndex(1); setOpen(true); }} className="view-btn">
                                    <Link href="#">+</Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-3 col-md-6 col-sm-12 masonry-item small-column all presentation market recruitment">
                    <div className="project-block-one">
                        <div className="inner-box">
                            <figure className="image-box">
                                <div className="pattern-layer">
                                    <div className="pattern-1" style={{ backgroundImage: "url(/assets/images/shape/pattern-16.png)" }}></div>
                                    <div className="pattern-2" style={{ backgroundImage: "url(/assets/images/shape/pattern-17.png)" }}></div>
                                </div>
                                <Image src="/assets/images/project/project-36.jpg" alt="Image" width={442} height={442} priority />
                            </figure>
                            <div className="content-box">
                                <div className="text">
                                    <span>@ Presentation</span>
                                    <h3><Link href="/portfolio-4">Helping Bigbasket <br />Scale Up</Link></h3>
                                </div>
                                <div onClick={() => { setIndex(2); setOpen(true); }} className="view-btn">
                                    <Link href="#">+</Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-3 col-md-6 col-sm-12 masonry-item small-column all consulting technology">
                    <div className="project-block-one">
                        <div className="inner-box">
                            <figure className="image-box">
                                <div className="pattern-layer">
                                    <div className="pattern-1" style={{ backgroundImage: "url(/assets/images/shape/pattern-16.png)" }}></div>
                                    <div className="pattern-2" style={{ backgroundImage: "url(/assets/images/shape/pattern-17.png)" }}></div>
                                </div>
                                <Image src="/assets/images/project/project-37.jpg" alt="Image" width={442} height={442} priority />
                            </figure>
                            <div className="content-box">
                                <div className="text">
                                    <span>@ Presentation</span>
                                    <h3><Link href="/portfolio-4">Helping Bigbasket <br />Scale Up</Link></h3>
                                </div>
                                <div onClick={() => { setIndex(3); setOpen(true); }} className="view-btn">
                                    <Link href="#">+</Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-3 col-md-6 col-sm-12 masonry-item small-column all presentation consulting market recruitment">
                    <div className="project-block-one">
                        <div className="inner-box">
                            <figure className="image-box">
                                <div className="pattern-layer">
                                    <div className="pattern-1" style={{ backgroundImage: "url(/assets/images/shape/pattern-16.png)" }}></div>
                                    <div className="pattern-2" style={{ backgroundImage: "url(/assets/images/shape/pattern-17.png)" }}></div>
                                </div>
                                <Image src="/assets/images/project/project-38.jpg" alt="Image" width={442} height={442} priority />
                            </figure>
                            <div className="content-box">
                                <div className="text">
                                    <span>@ Presentation</span>
                                    <h3><Link href="/portfolio-4">Helping Bigbasket <br />Scale Up</Link></h3>
                                </div>
                                <div onClick={() => { setIndex(4); setOpen(true); }} className="view-btn">
                                    <Link href="#">+</Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-3 col-md-6 col-sm-12 masonry-item small-column all consulting presentation Recruitment technology">
                    <div className="project-block-one">
                        <div className="inner-box">
                            <figure className="image-box">
                                <div className="pattern-layer">
                                    <div className="pattern-1" style={{ backgroundImage: "url(/assets/images/shape/pattern-16.png)" }}></div>
                                    <div className="pattern-2" style={{ backgroundImage: "url(/assets/images/shape/pattern-17.png)" }}></div>
                                </div>
                                <Image src="/assets/images/project/project-39.jpg" alt="Image" width={442} height={442} priority />
                            </figure>
                            <div className="content-box">
                                <div className="text">
                                    <span>@ Presentation</span>
                                    <h3><Link href="/portfolio-4">Helping Bigbasket <br />Scale Up</Link></h3>
                                </div>
                                <div onClick={() => { setIndex(5); setOpen(true); }} className="view-btn">
                                    <Link href="#">+</Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-3 col-md-6 col-sm-12 masonry-item small-column all consulting technology">
                    <div className="project-block-one">
                        <div className="inner-box">
                            <figure className="image-box">
                                <div className="pattern-layer">
                                    <div className="pattern-1" style={{ backgroundImage: "url(/assets/images/shape/pattern-16.png)" }}></div>
                                    <div className="pattern-2" style={{ backgroundImage: "url(/assets/images/shape/pattern-17.png)" }}></div>
                                </div>
                                <Image src="/assets/images/project/project-40.jpg" alt="Image" width={442} height={442} priority />
                            </figure>
                            <div className="content-box">
                                <div className="text">
                                    <span>@ Presentation</span>
                                    <h3><Link href="/portfolio-4">Helping Bigbasket <br />Scale Up</Link></h3>
                                </div>
                                <div onClick={() => { setIndex(6); setOpen(true); }} className="view-btn">
                                    <Link href="#">+</Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-3 col-md-6 col-sm-12 masonry-item small-column all consulting technology">
                    <div className="project-block-one">
                        <div className="inner-box">
                            <figure className="image-box">
                                <div className="pattern-layer">
                                    <div className="pattern-1" style={{ backgroundImage: "url(/assets/images/shape/pattern-16.png)" }}></div>
                                    <div className="pattern-2" style={{ backgroundImage: "url(/assets/images/shape/pattern-17.png)" }}></div>
                                </div>
                                <Image src="/assets/images/project/project-41.jpg" alt="Image" width={442} height={442} priority />
                            </figure>
                            <div className="content-box">
                                <div className="text">
                                    <span>@ Presentation</span>
                                    <h3><Link href="/portfolio-4">Helping Bigbasket <br />Scale Up</Link></h3>
                                </div>
                                <div onClick={() => { setIndex(7); setOpen(true); }} className="view-btn">
                                    <Link href="#">+</Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="more-btn centred"><Link href="/portfolio-4">Load More</Link></div>

        </div>
        <Lightbox
        open={open}
        index={index}
        close={() => setOpen(false)}
        slides={slides}
        />
    </div>
  );
}
