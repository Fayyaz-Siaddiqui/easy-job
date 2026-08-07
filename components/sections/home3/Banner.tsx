'use client'

import { Autoplay, Navigation, Pagination, EffectFade } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import Link from "next/link";
import { siteInfo } from "@/constants/siteInfo";
const swiperOptions = {
    modules: [Autoplay, Pagination, Navigation, EffectFade],
    slidesPerView: 1,
    spaceBetween: 30,
    autoplay: {
        delay: 5000,
        disableOnInteraction: false,
    },
    loop: true,
    // Navigation
    navigation: {
        nextEl: '.swiper-next',
        prevEl: '.swiper-prev',
    },
    effect: "fade", // 👈 enables fade transition
    fadeEffect: {
        crossFade: true, // smooth fade between slides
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
            slidesPerView: 1,
            spaceBetween: 30,
        },
        1199: {
            slidesPerView: 1,
            spaceBetween: 30,
        },
        1350: {
            slidesPerView: 1,
            spaceBetween: 30,
        },
    }
}

export default function Banner() {
  return (
    <>
        <section className="banner-section style-three">
            <Swiper {...swiperOptions} className="banner-carousel">
                <SwiperSlide>
                    <div className="slide-item">
                        <div className="image-layer" style={{ backgroundImage: "url(/assets/images/banner/banner-07.jpg)" }}></div>
                        <div className="pattern-layer">
                            <div className="pattern-1" style={{ backgroundImage: "url(/assets/images/shape/pattern-26.png)" }}></div>
                            <div className="pattern-2" style={{ backgroundImage: "url(/assets/images/shape/pattern-27.png)" }}></div>
                            <div className="pattern-3" style={{ backgroundImage: "url(/assets/images/shape/pattern-28.png)" }}></div>
                            <div className="pattern-4" style={{ backgroundImage: "url(/assets/images/shape/pattern-29.png)" }}></div>
                            <div className="pattern-5" style={{ backgroundImage: "url(/assets/images/shape/pattern-30.png)" }}></div>
                        </div>
                        <div className="auto-container">
                            <div className="row clearfix">
                                <div className="col-lg-10 col-md-12 col-sm-12 offset-lg-2 content-column">
                                    <div className="content-box">
                                        <h1> TOP-TIER TALENT STRATEGY</h1>
                                        <h2>TAILORED HR SERVICES</h2>
                                        <p>Strategic workforce solutions driven by innovation, trust, and excellence.</p>
                                        <div className="btn-box">
                                            <Link href="/contact" className="btn-one">Hire Now</Link>
                                        </div>
                                    </div> 
                                </div>
                            </div> 
                        </div>
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className="slide-item">
                        <div className="image-layer" style={{ backgroundImage: "url(/assets/images/banner/banner-08.jpg)" }}></div>
                        <div className="pattern-layer">
                            <div className="pattern-1" style={{ backgroundImage: "url(/assets/images/shape/pattern-26.png)" }}></div>
                            <div className="pattern-2" style={{ backgroundImage: "url(/assets/images/shape/pattern-27.png)" }}></div>
                            <div className="pattern-3" style={{ backgroundImage: "url(/assets/images/shape/pattern-28.png)" }}></div>
                            <div className="pattern-4" style={{ backgroundImage: "url(/assets/images/shape/pattern-29.png)" }}></div>
                            <div className="pattern-5" style={{ backgroundImage: "url(/assets/images/shape/pattern-30.png)" }}></div>
                        </div>
                        <div className="auto-container">
                            <div className="row clearfix">
                                <div className="col-lg-10 col-md-12 col-sm-12 offset-lg-2 content-column">
                                    <div className="content-box">
                                        <h1>RECRUITMENT EXCELLENCE</h1>
                                        <h2> POWERING BUSINESS GROWTH</h2>
                                        <p>Connecting enterprise leaders with elite talent across global industries.</p>
                                        <div className="btn-box">
                                            <Link href="/contact" className="btn-one">Hire Now</Link>
                                        </div>
                                    </div>
                                </div>
                            </div>   
                        </div>
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className="slide-item">
                        <div className="image-layer" style={{ backgroundImage: "url(/assets/images/banner/banner-09.jpg)" }}></div>
                        <div className="pattern-layer">
                            <div className="pattern-1" style={{ backgroundImage: "url(/assets/images/shape/pattern-26.png)" }}></div>
                            <div className="pattern-2" style={{ backgroundImage: "url(/assets/images/shape/pattern-27.png)" }}></div>
                            <div className="pattern-3" style={{ backgroundImage: "url(/assets/images/shape/pattern-28.png)" }}></div>
                            <div className="pattern-4" style={{ backgroundImage: "url(/assets/images/shape/pattern-29.png)" }}></div>
                            <div className="pattern-5" style={{ backgroundImage: "url(/assets/images/shape/pattern-30.png)" }}></div>
                        </div>
                        <div className="auto-container">
                            <div className="row clearfix">
                                <div className="col-lg-10 col-md-12 col-sm-12 offset-lg-2 content-column">
                                    <div className="content-box">
                                        <h1>WORKFORCE MANAGEMENT</h1>
                                        <h2>SMART HUMAN CAPITAL</h2>
                                        <p>Transforming team operations with scalable and modern staffing models.</p>
                                        <div className="btn-box">
                                            <Link href="/contact" className="btn-one">Hire Now</Link>
                                        </div>
                                    </div> 
                                </div>
                            </div> 
                        </div>
                    </div>
                </SwiperSlide>
                <div className="swiper-nav">
                    <div className="swiper-prev"><span className="flaticon-arrowhead-thin-outline-to-the-left"></span></div>
                    <div className="swiper-next"><span className="flaticon-right-arrow-2"></span></div>
                </div>
            </Swiper>
            {/* <div className="social-box">
                <ul className="social-links">
                    <li>Follow :</li>
                    <li><Link href="/">Fb</Link></li>
                    <li><Link href="/">Tw</Link></li>
                    <li><Link href="/">In</Link></li>
                </ul>
            </div> */}
            <div className="mail-box"><Link href={`mailto:${siteInfo.email}`}>{siteInfo.email}</Link></div>
        </section>
    </>
  )
}
