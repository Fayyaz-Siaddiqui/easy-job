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

export default function Advantage() {

    return (
            
        <section className="advantages-section">
            <div className="pattern-layer" style={{ backgroundImage: "url(/assets/images/shape/pattern-46.png)" }}></div>
            <div className="auto-container">
                <div className="sec-title centred">
                    <span className="top-title">Benefits of Eazy Recruitz</span>
                    <h2>Advantages of Working With Us</h2>
                    <p>Long established fact that a reader will be distracted by the <br />readable content of a page.</p>
                </div>
                <Swiper {...swiperOptions} className="four-item-carousel">
                    <SwiperSlide>
                        <div className="single-item">
                            <div className="inner-box">
                                <figure className="icon-box"><Image src="/assets/images/icons/icon-44.png" alt="Image" width={50} height={62} priority /></figure>
                                <h3>Certified Companies</h3>
                                <p>Indignation and dislike men who beguiled demoralized.</p>
                                <Link href="/overview-2"><i className="flaticon-right-arrow"></i>More Details</Link>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="single-item">
                            <div className="inner-box">
                                <figure className="icon-box"><Image src="/assets/images/icons/icon-45.png" alt="Image" width={62} height={62} priority /></figure>
                                <h3>Save Your Time</h3>
                                <p>Business it will frequently occur pleasures repudiated.</p>
                                <Link href="/overview-2"><i className="flaticon-right-arrow"></i>More Details</Link>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="single-item">
                            <div className="inner-box">
                                <figure className="icon-box"><Image src="/assets/images/icons/icon-46.png" alt="Image" width={62} height={62} priority /></figure>
                                <h3>Save Your Money</h3>
                                <p>Indignation and dislike men who beguiled demoralized.</p>
                                <Link href="/overview-2"><i className="flaticon-right-arrow"></i>More Details</Link>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="single-item">
                            <div className="inner-box">
                                <figure className="icon-box"><Image src="/assets/images/icons/icon-47.png" alt="Image" width={62} height={62} priority /></figure>
                                <h3>Broad Network</h3>
                                <p>Business it will frequently occur pleasures repudiated.</p>
                                <Link href="/overview-2"><i className="flaticon-right-arrow"></i>More Details</Link>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="single-item">
                            <div className="inner-box">
                                <figure className="icon-box"><Image src="/assets/images/icons/icon-46.png" alt="Image" width={62} height={62} priority /></figure>
                                <h3>Save Your Money</h3>
                                <p>Indignation and dislike men who beguiled demoralized.</p>
                                <Link href="/overview-2"><i className="flaticon-right-arrow"></i>More Details</Link>
                            </div>
                        </div>
                    </SwiperSlide>

                    <div className="owl-dot-style-two">
                        <div className="swiper-pagination"></div>
                    </div>

                </Swiper>
            </div>
        </section>
    )
}
