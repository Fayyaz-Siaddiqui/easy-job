"use client";

import { useState } from "react";
import CountUp from "react-countup";
import { Autoplay, Navigation, Pagination } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import Image from "next/image";
import Link from "next/link";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import Pricing from "@/components/sections/home2/Pricing";

export default function OverviewPage() {

    const [open, setOpen] = useState(false);
    const [index, setIndex] = useState(0);

    // Collect all lightbox images in one array
    const slides = [
    { src: "/assets/images/resource/growth-1.png" },
    { src: "/assets/images/resource/growth-1.png" },
    { src: "/assets/images/resource/growth-1.png" },
    ];

    const swiperOptions = {
    modules: [Autoplay, Pagination, Navigation],
    slidesPerView: 2,
    spaceBetween: 30,
    autoplay: {
        delay: 5000,
        disableOnInteraction: false,
    },
    loop: true,

    // Pagination
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },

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
            slidesPerView: 1,
            spaceBetween: 30,
        },
        991: {
            slidesPerView: 2,
            spaceBetween: 30,
        },
        1199: {
            slidesPerView: 2,
            spaceBetween: 30,
        },
        1350: {
            slidesPerView: 2,
            spaceBetween: 30,
        },
    }
}

    return (

        <>  
        <section className="hiring-strategies">
            <div className="auto-container">
                <div className="sec-title centred">
                    <span className="top-title">WELCOME TO OUR PLATFORM</span>
                    <h2>Improve Your Hiring Strategies</h2>
                    <p>Modern recruitment models designed to connect growing businesses with qualified, high-performing talent.</p>
                </div>
                <div className="inner-box">
                    <div className="title-inner bg-color-2">
                        <div className="pattern-layer" style={{ backgroundImage: "url(/assets/images/shape/pattern-40.png)" }}></div>
                        <h2>Are You Looking for an Employee?...</h2>
                        <Link href="/contact" className="theme-btn-two">Hire Now</Link>
                    </div>
                    <div className="funfact-inner clearfix">
                        <div className="row clearfix">
                            <div className="col-lg-4 col-md-6 col-sm-12 counter-column">
                                <div className="counter-block">
                                    <div className="count-outer count-box">
                                        <span>0</span><span className="count-text"><CountUp end={8} duration={3} /></span><span className="icon flaticon-up-arrow-2"></span>
                                    </div>
                                    <h6>Years of Experience in Field</h6>
                                </div>
                            </div>
                            <div className="col-lg-4 col-md-6 col-sm-12 counter-column">
                                <div className="counter-block">
                                    <div className="count-outer count-box">
                                        <span className="count-text"><CountUp end={125} duration={3} /></span>
                                    </div>
                                    <h6>Companies With Our Tie-up</h6>
                                </div>
                            </div>
                            <div className="col-lg-4 col-md-6 col-sm-12 counter-column">
                                <div className="counter-block">
                                    <div className="count-outer count-box">
                                        <span className="count-text"><CountUp end={6} duration={3} /></span><span>.2k</span>
                                    </div>
                                    <h6>recruitments <br />for our partners</h6>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        
        <section className="solutions-problems">
            <div className="auto-container">
                <div className="upper-box">
                    <div className="row clearfix">
                        <div className="col-lg-6 col-md-12 col-sm-12 title-column">
                            <div className="title-inner">
                                <h2>Realistic & <br />Common sense <br />Solutions to HR Problems</h2>
                                <p>Tailored talent strategies designed to resolve complex workplace challenges and streamline operational hiring.</p>
                            </div>
                        </div>
                        <div className="col-lg-6 col-md-12 col-sm-12 inner-column">
                            <div className="inner-box">
                                <div className="row clearfix">
                                    <div className="col-lg-6 col-md-6 col-sm-12 column">
                                        <div className="single-item">
                                            <figure className="icon-box"><Image src="/assets/images/icons/icon-54.png" alt="Image" width={65} height={65} priority /></figure>
                                            <h3>Understand Your <br />Needs</h3>
                                            <p>Analyzing exact technical and culture requirements before talent sourcing.</p>
                                            <Link href="/contact"><i className="flaticon-right-arrow"></i>Start Discuss</Link>
                                        </div>
                                    </div>
                                    <div className="col-lg-6 col-md-6 col-sm-12 column">
                                        <div className="single-item">
                                            <figure className="icon-box"><Image src="/assets/images/icons/icon-55.png" alt="Image" width={65} height={65} priority /></figure>
                                            <h3>Find the Perfect Candidate</h3>
                                            <p>Matching pre-vetted professionals directly to your specific job roles.</p>
                                            <Link href="/apply-now"><i className="flaticon-right-arrow"></i>Apply Now</Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="carousel-box">
                    <Swiper {...swiperOptions} className="two-column-carousel">
                        <SwiperSlide>
                            <div className="single-item">
                                <div className="inner-box">
                                    <figure className="image-box"><Image src="/assets/images/resource/solutions-2.jpg" alt="Image" width={470} height={300} priority /></figure>
                                    <div className="lower-content">
                                        <h3>Customized Staffing Solutions and Relationship Building.</h3>
                                    </div>
                                    <div className="side-content">
                                        <div className="content-box">
                                            <span>01.</span>
                                            <figure className="icon-box"><Image src="/assets/images/icons/icon-56.png" alt="Image" width={62} height={58} priority /></figure>
                                        </div>
                                        <div className="overlay-box">
                                            <span>01.</span>
                                            <Link href="/overview"><i className="flaticon-right-arrow-angle"></i></Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="single-item">
                                <div className="inner-box">
                                    <figure className="image-box"><Image src="/assets/images/resource/solutions-1.jpg" alt="Image" width={470} height={300} priority /></figure>
                                    <div className="lower-content">
                                        <h3>Full-Service Recruiting & Solutions.</h3>
                                    </div>
                                    <div className="side-content">
                                        <div className="content-box">
                                            <span>02.</span>
                                            <figure className="icon-box"><Image src="/assets/images/icons/icon-57.png" alt="Image" width={62} height={58} priority /></figure>
                                        </div>
                                        <div className="overlay-box">
                                            <span>02.</span>
                                            <Link href="/overview"><i className="flaticon-right-arrow-angle"></i></Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="single-item">
                                <div className="inner-box">
                                    <figure className="image-box"><Image src="/assets/images/resource/solutions-2.jpg" alt="Image" width={470} height={300} priority /></figure>
                                    <div className="lower-content">
                                        <h3>Customized Staffing Solutions and Relationship Building.</h3>
                                    </div>
                                    <div className="side-content">
                                        <div className="content-box">
                                            <span>01.</span>
                                            <figure className="icon-box"><Image src="/assets/images/icons/icon-56.png" alt="Image" width={62} height={58} priority /></figure>
                                        </div>
                                        <div className="overlay-box">
                                            <span>01.</span>
                                            <Link href="/contact"><i className="flaticon-right-arrow-angle"></i></Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="single-item">
                                <div className="inner-box">
                                    <figure className="image-box"><Image src="/assets/images/resource/solutions-1.jpg" alt="Image" width={470} height={300} priority /></figure>
                                    <div className="lower-content">
                                        <h3>Full-Service Recruiting & Solutions.</h3>
                                    </div>
                                    <div className="side-content">
                                        <div className="content-box">
                                            <span>02.</span>
                                            <figure className="icon-box"><Image src="/assets/images/icons/icon-57.png" alt="Image" width={62} height={58} priority /></figure>
                                        </div>
                                        <div className="overlay-box">
                                            <span>02.</span>
                                            <Link href="/contact"><i className="flaticon-right-arrow-angle"></i></Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                        <div className="owl-dot-style-two">
                            <div className="swiper-pagination"></div>
                        </div>
                    </Swiper>
                </div>
            </div>
        </section>
        
        <section className="growth-section">
            <div className="pattern-layer wow slideInLeft animated animated" data-wow-delay="00ms" data-wow-duration="1500ms" style={{ backgroundImage: "url(/assets/images/icons/growth-icon.png)" }}></div>
            <div className="auto-container">
                <div className="sec-title light centred">
                    <span className="top-title">Recruitment Growth Rate</span>
                    <h2>Our Increased Market Size</h2>
                </div>
                <div className="image-box">
                    <div onClick={() => { setIndex(0); setOpen(true); }} className="cursor-pointer">
                        <figure className="image"><Image src="/assets/images/resource/growth-1.png" alt="Image" width={1340} height={493} priority /></figure>
                    </div>
                </div>
            </div>
            <Lightbox
                open={open}
                index={index}
                close={() => setOpen(false)}
                slides={slides}
            />
        </section>
        <div className="pt_150"></div>
        {/* <Pricing/> */}
        </> 
    )
}
