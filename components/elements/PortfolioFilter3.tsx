"use client";
import Image from "next/image";
import Link from "next/link";
import Isotope from "isotope-layout";
import { useEffect, useRef, useState, useCallback } from "react";

interface PortfolioFilterProps {
  defaultFilter?: 3;
}

export default function PortfolioFilter3({}: PortfolioFilterProps) {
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
    <div className="auto-container">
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
                                <Image src="/assets/images/project/project-27.jpg" alt="Image" width={270} height={270} priority />
                            </figure>
                            <div className="content-box">
                                <div className="text">
                                    <span>@ Presentation</span>
                                    <h3><Link href="/portfolio-3">Helping Bigbasket Scale Up</Link></h3>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-6 col-md-6 col-sm-12 masonry-item small-column all consulting presentation technology">
                    <div className="project-block-one">
                        <div className="inner-box">
                            <figure className="image-box">
                                <Image src="/assets/images/project/project-28.jpg" alt="Image" width={570} height={270} priority />
                            </figure>
                            <div className="content-box">
                                <div className="text">
                                    <span>@ Presentation</span>
                                    <h3><Link href="/portfolio-3">Helping Bigbasket <br />Scale Up</Link></h3>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-3 col-md-6 col-sm-12 masonry-item small-column all presentation market recruitment">
                    <div className="project-block-one">
                        <div className="inner-box">
                            <figure className="image-box">
                                <Image src="/assets/images/project/project-29.jpg" alt="Image" width={270} height={570} priority />
                            </figure>
                            <div className="content-box">
                                <div className="text">
                                    <span>@ Presentation</span>
                                    <h3><Link href="/portfolio-3">Helping Bigbasket Scale Up</Link></h3>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-6 col-md-6 col-sm-12 masonry-item small-column all consulting technology">
                    <div className="project-block-one">
                        <div className="inner-box">
                            <figure className="image-box">
                                <Image src="/assets/images/project/project-30.jpg" alt="Image" width={570} height={570} priority />
                            </figure>
                            <div className="content-box">
                                <div className="text">
                                    <span>@ Presentation</span>
                                    <h3><Link href="/portfolio-3">Helping Bigbasket <br />Scale Up</Link></h3>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-3 col-md-6 col-sm-12 masonry-item small-column all presentation consulting market recruitment">
                    <div className="project-block-one">
                        <div className="inner-box">
                            <figure className="image-box">
                                <Image src="/assets/images/project/project-31.jpg" alt="Image" width={270} height={270} priority />
                            </figure>
                            <div className="content-box">
                                <div className="text">
                                    <span>@ Presentation</span>
                                    <h3><Link href="/portfolio-3">Helping Bigbasket Scale Up</Link></h3>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-6 col-md-6 col-sm-12 masonry-item small-column all consulting presentation Recruitment technology">
                    <div className="project-block-one">
                        <div className="inner-box">
                            <figure className="image-box">
                                <Image src="/assets/images/project/project-33.jpg" alt="Image" width={570} height={570} priority />
                            </figure>
                            <div className="content-box">
                                <div className="text">
                                    <span>@ Presentation</span>
                                    <h3><Link href="/portfolio-3">Helping Bigbasket <br />Scale Up</Link></h3>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-6 col-md-6 col-sm-12 masonry-item small-column all consulting technology">
                    <div className="project-block-one">
                        <div className="inner-box">
                            <figure className="image-box">
                                <Image src="/assets/images/project/project-32.jpg" alt="Image" width={570} height={270} priority />
                            </figure>
                            <div className="content-box">
                                <div className="text">
                                    <span>@ Presentation</span>
                                    <h3><Link href="/portfolio-3">Helping Bigbasket <br />Scale Up</Link></h3>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="more-btn centred"><Link href="/portfolio-3">Load More</Link></div>

        </div>
    </div>
  );
}
