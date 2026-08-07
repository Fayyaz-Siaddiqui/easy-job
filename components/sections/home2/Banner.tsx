'use client'
import { Autoplay, Navigation, Pagination, EffectFade } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import Link from "next/link";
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
        nextEl: '.swiper-prev',
        prevEl: '.swiper-next',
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
        <section className="banner-section style-two">
            <Swiper {...swiperOptions} className="banner-carousel">
                <SwiperSlide>
                    <div className="slide-item">
                        <div className="pattern-layer">
                            <div className="pattern-1" style={{ backgroundImage: "url(/assets/images/shape/pattern-12.png)" }}></div>
                            <div className="pattern-2" style={{ backgroundImage: "url(/assets/images/shape/pattern-13.png)" }}></div>
                        </div>
                        <div className="image-layer" style={{ backgroundImage: "url(/assets/images/banner/banner-4.jpg)" }}></div>
                        <div className="auto-container">
                            <div className="content-box">
                                <span>Engaged with Staffing</span>
                                <h1>Partnering You for Your Human Resource Require.</h1>
                                <div className="btn-box">
                                    <Link href="/" className="btn-one">Hire Now</Link>
                                    <Link href="/" className="btn-two">Apply Now</Link>
                                </div>
                            </div>  
                        </div>
                    </div>
                </SwiperSlide>
                <SwiperSlide> 
                    <div className="slide-item">
                        <div className="pattern-layer">
                            <div className="pattern-1" style={{ backgroundImage: "url(/assets/images/shape/pattern-12.png)" }}></div>
                            <div className="pattern-2" style={{ backgroundImage: "url(/assets/images/shape/pattern-13.png)" }}></div>
                        </div>
                        <div className="image-layer" style={{ backgroundImage: "url(/assets/images/banner/banner-5.jpg)" }}></div>
                        <div className="auto-container">
                            <div className="content-box">
                                <span>The personnel touch</span>
                                <h1>Shining a Light on Your HR & Employment Law Issues</h1>
                                <div className="btn-box">
                                    <Link href="/" className="btn-one">Hire Now</Link>
                                    <Link href="/" className="btn-two">Apply Now</Link>
                                </div>
                            </div>  
                        </div>
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className="slide-item">
                        <div className="pattern-layer">
                            <div className="pattern-1" style={{ backgroundImage: "url(/assets/images/shape/pattern-12.png)" }}></div>
                            <div className="pattern-2" style={{ backgroundImage: "url(/assets/images/shape/pattern-13.png)" }}></div>
                        </div>
                        <div className="image-layer" style={{ backgroundImage: "url(/assets/images/banner/banner-6.jpg)" }}></div>
                        <div className="auto-container">
                            <div className="content-box">
                                <span>Choose the best from rest</span>
                                <h1>Eazy Recruitz Provide Employment & Opportunities </h1>
                                <div className="btn-box">
                                    <Link href="/" className="btn-one">Hire Now</Link>
                                    <Link href="/" className="btn-two">Apply Now</Link>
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
            <a href="#chooseus" className="mouse-btn-down scroll-to-target">
                <div className="icon-box">
                    <i className="flaticon-menu"></i>
                    <i className="flaticon-angle-arrow-down"></i>
                </div>
            </a>
        </section>
    </>
  )
}
