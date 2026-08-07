'use client'
import { Autoplay, Navigation, Pagination } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import Image from "next/image";
import Link from "next/link";

const swiperOptions = {
    modules: [Autoplay, Pagination, Navigation],
    slidesPerView: 2,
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

export default function ServiceCarousel() {
  return (
    <>
        <div className="swiper-inner">
            <Swiper {...swiperOptions} className="latest-project-carousel">
                <SwiperSlide>
                    <div className="project-block-two">
                        <div className="inner-box">
                            <figure className="image-box"><Image src="/assets/images/project/project-10.jpg" alt="Image" width={370} height={370} priority /></figure>
                            <div className="content-box">
                                <div className="text">
                                    <span>@ Presentation</span>
                                    <h3><Link href="/temprory-staffing">Helping Bigbasket Scale Up</Link></h3>
                                </div>
                                <div className="link"><Link href="/temprory-staffing"><i className="flaticon-right-arrow-angle"></i></Link></div>
                            </div>
                        </div>
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className="project-block-two">
                        <div className="inner-box">
                            <figure className="image-box"><Image src="/assets/images/project/project-11.jpg" alt="Image" width={370} height={370} priority /></figure>
                            <div className="content-box">
                                <div className="text">
                                    <span>@ Presentation</span>
                                    <h3><Link href="/temprory-staffing">Helping Bigbasket Scale Up</Link></h3>
                                </div>
                                <div className="link"><Link href="/temprory-staffing"><i className="flaticon-right-arrow-angle"></i></Link></div>
                            </div>
                        </div>
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className="project-block-two">
                        <div className="inner-box">
                            <figure className="image-box"><Image src="/assets/images/project/project-10.jpg" alt="Image" width={370} height={370} priority /></figure>
                            <div className="content-box">
                                <div className="text">
                                    <span>@ Presentation</span>
                                    <h3><Link href="/temprory-staffing">Helping Bigbasket Scale Up</Link></h3>
                                </div>
                                <div className="link"><Link href="/temprory-staffing"><i className="flaticon-right-arrow-angle"></i></Link></div>
                            </div>
                        </div>
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className="project-block-two">
                        <div className="inner-box">
                            <figure className="image-box"><Image src="/assets/images/project/project-11.jpg" alt="Image" width={370} height={370} priority /></figure>
                            <div className="content-box">
                                <div className="text">
                                    <span>@ Presentation</span>
                                    <h3><Link href="/temprory-staffing">Helping Bigbasket Scale Up</Link></h3>
                                </div>
                                <div className="link"><Link href="/temprory-staffing"><i className="flaticon-right-arrow-angle"></i></Link></div>
                            </div>
                        </div>
                    </div>
                </SwiperSlide>
            </Swiper>
            <div className="swiper-nav">
                <div className="swiper-prev"><span className="flaticon-left-arrow-1"></span></div>
                <div className="swiper-next"><span className="flaticon-right-arrow"></span></div>
            </div>
        </div>
    </>
  )
}
