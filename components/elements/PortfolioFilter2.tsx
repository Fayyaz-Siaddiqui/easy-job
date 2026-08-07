"use client";
import Image from "next/image";
import Link from "next/link";
import Isotope from "isotope-layout";
import { useEffect, useRef, useState, useCallback } from "react";

interface PortfolioFilterProps {
  defaultFilter?: 2;
}

export default function PortfolioFilter2({}: PortfolioFilterProps) {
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
                <div className="col-lg-4 col-md-6 col-sm-12 masonry-item small-column all presentation consulting market recruitment">
                    <div className="project-block-two">
                        <div className="inner-box">
                            <figure className="image-box"><Image src="/assets/images/project/project-18.jpg" alt="Image" width={370} height={370} priority /></figure>
                            <div className="content-box">
                                <div className="text">
                                    <span>@ Presentation</span>
                                    <h3><Link href="/portfolio-2">Helping Bigbasket Scale Up</Link></h3>
                                </div>
                                <div className="link"><Link href="/portfolio-2"><i className="flaticon-right-arrow-angle"></i></Link></div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-4 col-md-6 col-sm-12 masonry-item small-column all consulting presentation technology">
                    <div className="project-block-two">
                        <div className="inner-box">
                            <figure className="image-box"><Image src="/assets/images/project/project-19.jpg" alt="Image" width={370} height={370} priority /></figure>
                            <div className="content-box">
                                <div className="text">
                                    <span>@ Presentation</span>
                                    <h3><Link href="/portfolio-2">Helping Bigbasket Scale Up</Link></h3>
                                </div>
                                <div className="link"><Link href="/portfolio-2"><i className="flaticon-right-arrow-angle"></i></Link></div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-4 col-md-6 col-sm-12 masonry-item small-column all presentation market recruitment">
                    <div className="project-block-two">
                        <div className="inner-box">
                            <figure className="image-box"><Image src="/assets/images/project/project-20.jpg" alt="Image" width={370} height={370} priority /></figure>
                            <div className="content-box">
                                <div className="text">
                                    <span>@ Presentation</span>
                                    <h3><Link href="/portfolio-2">Helping Bigbasket Scale Up</Link></h3>
                                </div>
                                <div className="link"><Link href="/portfolio-2"><i className="flaticon-right-arrow-angle"></i></Link></div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-4 col-md-6 col-sm-12 masonry-item small-column all consulting technology">
                    <div className="project-block-two">
                        <div className="inner-box">
                            <figure className="image-box"><Image src="/assets/images/project/project-21.jpg" alt="Image" width={370} height={370} priority /></figure>
                            <div className="content-box">
                                <div className="text">
                                    <span>@ Presentation</span>
                                    <h3><Link href="/portfolio-2">Helping Bigbasket Scale Up</Link></h3>
                                </div>
                                <div className="link"><Link href="/portfolio-2"><i className="flaticon-right-arrow-angle"></i></Link></div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-4 col-md-6 col-sm-12 masonry-item small-column all presentation consulting market recruitment">
                    <div className="project-block-two">
                        <div className="inner-box">
                            <figure className="image-box"><Image src="/assets/images/project/project-22.jpg" alt="Image" width={370} height={370} priority /></figure>
                            <div className="content-box">
                                <div className="text">
                                    <span>@ Presentation</span>
                                    <h3><Link href="/portfolio-2">Helping Bigbasket Scale Up</Link></h3>
                                </div>
                                <div className="link"><Link href="/portfolio-2"><i className="flaticon-right-arrow-angle"></i></Link></div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-4 col-md-6 col-sm-12 masonry-item small-column all consulting presentation Recruitment technology">
                    <div className="project-block-two">
                        <div className="inner-box">
                            <figure className="image-box"><Image src="/assets/images/project/project-23.jpg" alt="Image" width={370} height={370} priority /></figure>
                            <div className="content-box">
                                <div className="text">
                                    <span>@ Presentation</span>
                                    <h3><Link href="/portfolio-2">Helping Bigbasket Scale Up</Link></h3>
                                </div>
                                <div className="link"><Link href="/portfolio-2"><i className="flaticon-right-arrow-angle"></i></Link></div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-4 col-md-6 col-sm-12 masonry-item small-column all consulting technology">
                    <div className="project-block-two">
                        <div className="inner-box">
                            <figure className="image-box"><Image src="/assets/images/project/project-24.jpg" alt="Image" width={370} height={370} priority /></figure>
                            <div className="content-box">
                                <div className="text">
                                    <span>@ Presentation</span>
                                    <h3><Link href="/portfolio-2">Helping Bigbasket Scale Up</Link></h3>
                                </div>
                                <div className="link"><Link href="/portfolio-2"><i className="flaticon-right-arrow-angle"></i></Link></div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-4 col-md-6 col-sm-12 masonry-item small-column all presentation consulting market recruitment">
                    <div className="project-block-two">
                        <div className="inner-box">
                            <figure className="image-box"><Image src="/assets/images/project/project-25.jpg" alt="Image" width={370} height={370} priority /></figure>
                            <div className="content-box">
                                <div className="text">
                                    <span>@ Presentation</span>
                                    <h3><Link href="/portfolio-2">Helping Bigbasket Scale Up</Link></h3>
                                </div>
                                <div className="link"><Link href="/portfolio-2"><i className="flaticon-right-arrow-angle"></i></Link></div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-4 col-md-6 col-sm-12 masonry-item small-column all consulting presentation Recruitment technology">
                    <div className="project-block-two">
                        <div className="inner-box">
                            <figure className="image-box"><Image src="/assets/images/project/project-26.jpg" alt="Image" width={370} height={370} priority /></figure>
                            <div className="content-box">
                                <div className="text">
                                    <span>@ Presentation</span>
                                    <h3><Link href="/portfolio-2">Helping Bigbasket Scale Up</Link></h3>
                                </div>
                                <div className="link"><Link href="/portfolio-2"><i className="flaticon-right-arrow-angle"></i></Link></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="pagination-wrapper centred">
                <ul className="pagination">
                    <li><Link href="/portfolio-2"><i className="flaticon-arrowhead-thin-outline-to-the-left"></i></Link></li>
                    <li><Link href="/portfolio-2" className="active">1</Link></li>
                    <li><Link href="/portfolio-2">2</Link></li>
                    <li><Link href="/portfolio-2"><i className="flaticon-right-arrow-2"></i></Link></li>
                </ul>
            </div>

        </div>
    </div>
  );
}
