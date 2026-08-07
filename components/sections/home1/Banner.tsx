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
        <section className="banner-section style-one">
            <Swiper {...swiperOptions} className="banner-carousel">
                <SwiperSlide>
                    <div className="slide-item style-one">
                        <div className="image-layer" style={{ backgroundImage: "url(/assets/images/banner/banner-1.jpg)" }}></div>
                        <div className="pattern-layer">
                            <div className="pattern-1" style={{ backgroundImage: "url(/assets/images/shape/pattern-1.png)" }}></div>
                            <div className="pattern-2" style={{ backgroundImage: "url(/assets/images/shape/pattern-2.png)" }}></div>
                        </div>
                        <div className="auto-container">
                            <div className="row clearfix">
                                <div className="col-xl-6 col-lg-12 col-md-12 content-column">
                                    <div className="content-box">
                                        <span>Engaged with Staffing</span>
                                        <h1>Partnering <br />You for Your <br />Human Resource Require.</h1>
                                        <p>By way of us you can achieve what you want.</p>
                                        <div className="btn-box">
                                            <Link href="/" className="theme-btn-two">Learn More</Link>
                                        </div>
                                    </div> 
                                </div>
                            </div> 
                        </div>
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className="slide-item style-two">
                        <div className="image-layer" style={{ backgroundImage: "url(/assets/images/banner/banner-2.jpg)" }}></div>
                        <div className="pattern-layer">
                            <div className="pattern-1" style={{ backgroundImage: "url(/assets/images/shape/pattern-3.png)" }}></div>
                            <div className="pattern-2" style={{ backgroundImage: "url(/assets/images/shape/pattern-4.png)" }}></div>
                        </div>
                        <div className="auto-container">
                            <div className="row clearfix">
                                <div className="col-xl-6 col-lg-12 col-md-12 offset-xl-6 content-column">
                                    <div className="content-box">
                                        <span>Engaged with Staffing</span>
                                        <h1>Shining a Light on Your HR <br />and Employment Law Issues</h1>
                                        <p>By way of us you can achieve what you want.</p>
                                        <div className="btn-box">
                                            <Link href="/" className="theme-btn-two">Learn More</Link>
                                        </div>
                                    </div> 
                                </div>
                            </div> 
                        </div>
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className="slide-item style-one">
                        <div className="image-layer" style={{ backgroundImage: "url(/assets/images/banner/banner-3.jpg)" }}></div>
                        <div className="pattern-layer">
                            <div className="pattern-1" style={{ backgroundImage: "url(/assets/images/shape/pattern-1.png)" }}></div>
                            <div className="pattern-2" style={{ backgroundImage: "url(/assets/images/shape/pattern-2.png)" }}></div>
                        </div>
                        <div className="auto-container">
                            <div className="row clearfix">
                                <div className="col-xl-7 col-lg-12 col-md-12 content-column">
                                    <div className="content-box">
                                        <span>Engaged with Staffing</span>
                                        <h1>Eazy Recruitz <br />Provide Employment Opportunities</h1>
                                        <p>By way of us you can achieve what you want.</p>
                                        <div className="btn-box">
                                            <Link href="/" className="theme-btn-two">Learn More</Link>
                                        </div>
                                    </div>  
                                </div>
                            </div> 
                        </div>
                    </div>
                </SwiperSlide>
            </Swiper>
        </section>
    </>
  )
}
