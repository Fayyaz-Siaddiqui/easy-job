'use client'
import { Autoplay, Navigation, Pagination } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import Image from "next/image";
import Link from "next/link";
const swiperOptions = {
    modules: [Autoplay, Pagination, Navigation],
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

export default function PostSlider() {
  return (
    <>  
        <Swiper {...swiperOptions} className="banner-carousel">
            <SwiperSlide>
                <figure className="image-box">
                    <Link href="/blog-details"><Image src="/assets/images/news/news-9.jpg" alt="Image" width={770} height={600} priority /></Link>
                    <span className="post-date">22<br />May</span>
                </figure>
            </SwiperSlide>
            <SwiperSlide>
                <figure className="image-box">
                    <Link href="/blog-details"><Image src="/assets/images/news/news-8.jpg" alt="Image" width={770} height={600} priority /></Link>
                    <span className="post-date">22<br />May</span>
                </figure>
            </SwiperSlide>
            <SwiperSlide>
                <figure className="image-box">
                    <Link href="/blog-details"><Image src="/assets/images/news/news-7.jpg" alt="Image" width={770} height={600} priority /></Link>
                    <span className="post-date">22<br />May</span>
                </figure>
            </SwiperSlide>

            <div className="swiper-nav">
                <div className="swiper-prev"><span className="flaticon-arrowhead-thin-outline-to-the-left"></span></div>
                <div className="swiper-next"><span className="flaticon-right-arrow-2"></span></div>
            </div>

        </Swiper>
    </>
  )
}
