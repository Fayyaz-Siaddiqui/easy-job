"use client";

import { useState } from "react";
import { Autoplay, Navigation, Pagination } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import Image from "next/image";
import Link from "next/link";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

const swiperOptions = {
    modules: [Autoplay, Pagination, Navigation],
    slidesPerView: 1,
    spaceBetween: 30,
    autoplay: {
        delay: 5000,
        disableOnInteraction: false,
    },
    loop: true,

    breakpoints: {
        320: {
            slidesPerView: 1,
            spaceBetween: 30,
        },
        575: {
            slidesPerView: 1,
            spaceBetween: 30,
        },
        767: {
            slidesPerView: 2,
            spaceBetween: 30,
        },
        991: {
            slidesPerView: 3,
            spaceBetween: 30,
        },
        1199: {
            slidesPerView: 4,
            spaceBetween: 30,
        },
        1350: {
            slidesPerView: 4,
            spaceBetween: 30,
        },
    }
}

export default function Project() {

    const [open, setOpen] = useState(false);
    const [index, setIndex] = useState(0);

    // Collect all lightbox images in one array
    const slides = [
    { src: "/assets/images/project/project-6.jpg" },
    { src: "/assets/images/project/project-7.jpg" },
    { src: "/assets/images/project/project-8.jpg" },
    { src: "/assets/images/project/project-9.jpg" },
    ];

  return (
    <>
        <section className="project-style-two">
            <div className="outer-container">
                <Swiper {...swiperOptions} className="theme_carousel testimonial-carousel">
                    <SwiperSlide>
                        <div className="project-block-one">
                            <div className="inner-box">
                                <figure className="image-box">
                                    <div className="pattern-layer">
                                        <div className="pattern-1" style={{ backgroundImage: "url(/assets/images/shape/pattern-16.png)" }}></div>
                                        <div className="pattern-2" style={{ backgroundImage: "url(/assets/images/shape/pattern-17.png)" }}></div>
                                    </div>
                                    <Image src="/assets/images/project/project-6.jpg" alt="Image" width={442} height={442} priority />
                                </figure>
                                <div className="content-box">
                                    <div className="text">
                                        <span>@ Presentation</span>
                                        <h3><Link href="/">Helping Bigbasket Scale Up</Link></h3>
                                    </div>
                                    <div onClick={() => { setIndex(0); setOpen(true); }} className="cursor-pointer">
                                        <div className="view-btn"><Link href="#">+</Link></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="project-block-one">
                            <div className="inner-box">
                                <figure className="image-box">
                                    <div className="pattern-layer">
                                        <div className="pattern-1" style={{ backgroundImage: "url(/assets/images/shape/pattern-16.png)" }}></div>
                                        <div className="pattern-2" style={{ backgroundImage: "url(/assets/images/shape/pattern-17.png)" }}></div>
                                    </div>
                                    <Image src="/assets/images/project/project-7.jpg" alt="Image" width={442} height={442} priority />
                                </figure>
                                <div className="content-box">
                                    <div className="text">
                                        <span>@ Presentation</span>
                                        <h3><Link href="/">Helping Bigbasket Scale Up</Link></h3>
                                    </div>
                                    <div onClick={() => { setIndex(1); setOpen(true); }} className="cursor-pointer">
                                        <div className="view-btn"><Link href="#">+</Link></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="project-block-one">
                            <div className="inner-box">
                                <figure className="image-box">
                                    <div className="pattern-layer">
                                        <div className="pattern-1" style={{ backgroundImage: "url(/assets/images/shape/pattern-16.png)" }}></div>
                                        <div className="pattern-2" style={{ backgroundImage: "url(/assets/images/shape/pattern-17.png)" }}></div>
                                    </div>
                                    <Image src="/assets/images/project/project-8.jpg" alt="Image" width={442} height={442} priority />
                                </figure>
                                <div className="content-box">
                                    <div className="text">
                                        <span>@ Presentation</span>
                                        <h3><Link href="/">Helping Bigbasket Scale Up</Link></h3>
                                    </div>
                                    <div onClick={() => { setIndex(2); setOpen(true); }} className="cursor-pointer">
                                        <div className="view-btn"><Link href="#">+</Link></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="project-block-one">
                            <div className="inner-box">
                                <figure className="image-box">
                                    <div className="pattern-layer">
                                        <div className="pattern-1" style={{ backgroundImage: "url(/assets/images/shape/pattern-16.png)" }}></div>
                                        <div className="pattern-2" style={{ backgroundImage: "url(/assets/images/shape/pattern-17.png)" }}></div>
                                    </div>
                                    <Image src="/assets/images/project/project-9.jpg" alt="Image" width={442} height={442} priority />
                                </figure>
                                <div className="content-box">
                                    <div className="text">
                                        <span>@ Presentation</span>
                                        <h3><Link href="/">Helping Bigbasket Scale Up</Link></h3>
                                    </div>
                                    <div onClick={() => { setIndex(3); setOpen(true); }} className="cursor-pointer">
                                        <div className="view-btn"><Link href="#">+</Link></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                </Swiper>
                <div className="more-text centred"><p>Interested to work with us? <Link href="/">Let&apos;s get started</Link></p></div>
            </div>
            <Lightbox
            open={open}
            index={index}
            close={() => setOpen(false)}
            slides={slides}
            />
        </section>
    </>
  )
}
