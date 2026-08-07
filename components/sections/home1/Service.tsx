'use client'
import Image from "next/image";
import Link from "next/link";

import { Autoplay, Navigation, Pagination } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"

const swiperOptions = {
    modules: [Autoplay, Pagination, Navigation],
    slidesPerView: 3,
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
            slidesPerView: 2,
            spaceBetween: 30,
        },
        991: {
            slidesPerView: 2,
            spaceBetween: 30,
        },
        1199: {
            slidesPerView: 3,
            spaceBetween: 30,
        },
        1350: {
            slidesPerView: 3,
            spaceBetween: 30,
        },
    }
}

export default function Service() {
  return (
    <>
        <section className="service-section">
            <div className="pattern-layer" style={{ backgroundImage: "url(/assets/images/shape/pattern-6.png)" }}></div>
            <div className="anim-icon">
                <div className="icon-1" style={{ backgroundImage: "url(/assets/images/icons/anim-icon-1.png)" }}></div>
                <div className="icon-2"></div>
            </div>
            <div className="auto-container">
                <div className="sec-title centred">
                    <span className="top-title">Solutions We Provide</span>
                    <h2>Inspiring Staffing Solutions</h2>
                    <p>Long established fact that a reader will be distracted by the <br />readable content of a page.</p>
                </div>
                <Swiper {...swiperOptions} className="three-item-carousel">
                    <SwiperSlide>
                        <div className="service-block-one">
                            <div className="inner-box">
                                <figure className="image-box"><Image src="/assets/images/service/service-1.jpg" alt="Image" width={370} height={300} priority /></figure>
                                <div className="lower-content">
                                    <div className="content-box">
                                        <div className="inner">
                                            <figure className="icon-box"><Image src="/assets/images/icons/icon-6.png" alt="Image" width={62} height={62} priority /></figure>
                                            <h4>Temporary</h4>
                                        </div>
                                        <div className="link"><Link href="/temprory-staffing">More Details</Link></div>
                                    </div>
                                    <div className="overlay-content">
                                        <p>Explain to you how this idea denouncing pleasure & praising pain was born.</p>
                                        <Link href="/temprory-staffing"><i className="flaticon-right-arrow"></i>More details</Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="service-block-one">
                            <div className="inner-box">
                                <figure className="image-box"><Image src="/assets/images/service/service-2.jpg" alt="Image" width={370} height={300} priority /></figure>
                                <div className="lower-content">
                                    <div className="content-box">
                                        <div className="inner">
                                            <figure className="icon-box"><Image src="/assets/images/icons/icon-5.png" alt="Image" width={62} height={62} priority /></figure>
                                            <h4>Direct Hire</h4>
                                        </div>
                                        <div className="link"><Link href="/direct-hire">More Details</Link></div>
                                    </div>
                                    <div className="overlay-content">
                                        <p>Explain to you how this idea denouncing pleasure & praising pain was born.</p>
                                        <Link href="/direct-hire"><i className="flaticon-right-arrow"></i>More details</Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="service-block-one">
                            <div className="inner-box">
                                <figure className="image-box"><Image src="/assets/images/service/service-3.jpg" alt="Image" width={370} height={300} priority /></figure>
                                <div className="lower-content">
                                    <div className="content-box">
                                        <div className="inner">
                                            <figure className="icon-box"><Image src="/assets/images/icons/icon-4.png" alt="Image" width={62} height={62} priority /></figure>
                                            <h4>Contract</h4>
                                        </div>
                                        <div className="link"><Link href="/contract-hire">More Details</Link></div>
                                    </div>
                                    <div className="overlay-content">
                                        <p>Explain to you how this idea denouncing pleasure & praising pain was born.</p>
                                        <Link href="/contract-hire"><i className="flaticon-right-arrow"></i>More details</Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="service-block-one">
                            <div className="inner-box">
                                <figure className="image-box"><Image src="/assets/images/service/service-1.jpg" alt="Image" width={370} height={300} priority /></figure>
                                <div className="lower-content">
                                    <div className="content-box">
                                        <div className="inner">
                                            <figure className="icon-box"><Image src="/assets/images/icons/icon-6.png" alt="Image" width={62} height={62} priority /></figure>
                                            <h4>Temporary</h4>
                                        </div>
                                        <div className="link"><Link href="/temprory-staffing">More Details</Link></div>
                                    </div>
                                    <div className="overlay-content">
                                        <p>Explain to you how this idea denouncing pleasure & praising pain was born.</p>
                                        <Link href="/temprory-staffing"><i className="flaticon-right-arrow"></i>More details</Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="service-block-one">
                            <div className="inner-box">
                                <figure className="image-box"><Image src="/assets/images/service/service-2.jpg" alt="Image" width={370} height={300} priority /></figure>
                                <div className="lower-content">
                                    <div className="content-box">
                                        <div className="inner">
                                            <figure className="icon-box"><Image src="/assets/images/icons/icon-5.png" alt="Image" width={62} height={62} priority /></figure>
                                            <h4>Direct Hire</h4>
                                        </div>
                                        <div className="link"><Link href="/direct-hire">More Details</Link></div>
                                    </div>
                                    <div className="overlay-content">
                                        <p>Explain to you how this idea denouncing pleasure & praising pain was born.</p>
                                        <Link href="/direct-hire"><i className="flaticon-right-arrow"></i>More details</Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="service-block-one">
                            <div className="inner-box">
                                <figure className="image-box"><Image src="/assets/images/service/service-3.jpg" alt="Image" width={370} height={300} priority /></figure>
                                <div className="lower-content">
                                    <div className="content-box">
                                        <div className="inner">
                                            <figure className="icon-box"><Image src="/assets/images/icons/icon-4.png" alt="Image" width={62} height={62} priority /></figure>
                                            <h4>Contract</h4>
                                        </div>
                                        <div className="link"><Link href="/contract-hire">More Details</Link></div>
                                    </div>
                                    <div className="overlay-content">
                                        <p>Explain to you how this idea denouncing pleasure & praising pain was born.</p>
                                        <Link href="/contract-hire"><i className="flaticon-right-arrow"></i>More details</Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                    <div className="owl-dot-style-one">
                        <div className="swiper-pagination"></div>
                    </div>
                </Swiper>
            </div>
        </section>
    </>
  )
}
