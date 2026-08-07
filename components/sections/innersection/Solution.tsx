'use client'
import Image from "next/image";
import Link from "next/link";
import { Autoplay, Navigation, Pagination } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"

const swiperOptions = {
    modules: [Autoplay, Pagination, Navigation],
    slidesPerView: 1,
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

export default function Solution() {

    return (
            
        <section className="solutions-problems sec-pad">
            <div className="auto-container">
                <div className="sec-title centred">
                    <span className="top-title">Welcome to Eazy Recruitz</span>
                    <h2>A Potential New Career Path</h2>
                    <p>Long established fact that a reader will be distracted by the <br />readable content of a page.</p>
                </div>
                <div className="carousel-box">
                    <Swiper {...swiperOptions} className="two-column-carousel">
                        <SwiperSlide>
                            <div className="single-item">
                                <div className="inner-box">
                                    <figure className="image-box"><Image src="/assets/images/resource/solutions-1.jpg" alt="Image" width={470} height={300} priority /></figure>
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
                                    <figure className="image-box"><Image src="/assets/images/resource/solutions-2.jpg" alt="Image" width={470} height={300} priority /></figure>
                                    <div className="lower-content">
                                        <h3>Full-Service Recruiting & Solutions.</h3>
                                    </div>
                                    <div className="side-content">
                                        <div className="content-box">
                                            <span>02.</span>
                                            <figure className="icon-box"><Image src="/assets/images/icons/icon-56.png" alt="Image" width={57} height={58} priority /></figure>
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
                                    <figure className="image-box"><Image src="/assets/images/resource/solutions-1.jpg" alt="Image" width={470} height={300} priority /></figure>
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
                                    <figure className="image-box"><Image src="/assets/images/resource/solutions-2.jpg" alt="Image" width={470} height={300} priority /></figure>
                                    <div className="lower-content">
                                        <h3>Full-Service Recruiting & Solutions.</h3>
                                    </div>
                                    <div className="side-content">
                                        <div className="content-box">
                                            <span>02.</span>
                                            <figure className="icon-box"><Image src="/assets/images/icons/icon-56.png" alt="Image" width={57} height={58} priority /></figure>
                                        </div>
                                        <div className="overlay-box">
                                            <span>02.</span>
                                            <Link href="/overview"><i className="flaticon-right-arrow-angle"></i></Link>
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
    )
}
