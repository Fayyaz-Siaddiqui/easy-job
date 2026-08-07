'use client'
import Image from "next/image";
import Link from "next/link";
import VideoModal from "@/components/elements/VideoPopup";
import { Autoplay, Navigation, Pagination } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"

const swiperOptions = {
    modules: [Autoplay, Pagination, Navigation],
    slidesPerView: 5,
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
            slidesPerView: 2,
            spaceBetween: 30,
        },
        767: {
            slidesPerView: 3,
            spaceBetween: 30,
        },
        991: {
            slidesPerView: 4,
            spaceBetween: 30,
        },
        1199: {
            slidesPerView: 5,
            spaceBetween: 30,
        },
        1350: {
            slidesPerView: 5,
            spaceBetween: 30,
        },
    }
}

export default function TestimonialClients() {

    return (
            
        <section className="clients-style-three">
            <div className="auto-container">
                <div className="video-content">
                    <div id="image_block_1">
                        <div className="image-box">
                            <div className="video-inner" style={{ backgroundImage: "url(/assets/images/resource/video-bg-3.jpg)" }}>
                                <VideoModal/>
                                <div className="border"></div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="clients-inner">
                    <Swiper {...swiperOptions} className="clients-carousel-2">
                        <SwiperSlide>
                            <figure className="clients-logo-box">
                                <Link href="/testimonial"><Image src="/assets/images/clients/clients-logo-19.png" alt="Image" width={170} height={130} priority /></Link>
                            </figure>
                        </SwiperSlide>
                        <SwiperSlide>
                            <figure className="clients-logo-box">
                                <Link href="/testimonial"><Image src="/assets/images/clients/clients-logo-20.png" alt="Image" width={170} height={130} priority /></Link>
                            </figure>
                        </SwiperSlide>
                        <SwiperSlide>
                            <figure className="clients-logo-box">
                                <Link href="/testimonial"><Image src="/assets/images/clients/clients-logo-21.png" alt="Image" width={170} height={130} priority /></Link>
                            </figure>
                        </SwiperSlide>
                        <SwiperSlide>
                            <figure className="clients-logo-box">
                                <Link href="/testimonial"><Image src="/assets/images/clients/clients-logo-22.png" alt="Image" width={170} height={130} priority /></Link>
                            </figure>
                        </SwiperSlide>
                        <SwiperSlide>
                            <figure className="clients-logo-box">
                                <Link href="/testimonial"><Image src="/assets/images/clients/clients-logo-23.png" alt="Image" width={170} height={130} priority /></Link>
                            </figure>
                        </SwiperSlide>
                        <SwiperSlide>
                            <figure className="clients-logo-box">
                                <Link href="/testimonial"><Image src="/assets/images/clients/clients-logo-19.png" alt="Image" width={170} height={130} priority /></Link>
                            </figure>
                        </SwiperSlide>
                        <SwiperSlide>
                            <figure className="clients-logo-box">
                                <Link href="/testimonial"><Image src="/assets/images/clients/clients-logo-20.png" alt="Image" width={170} height={130} priority /></Link>
                            </figure>
                        </SwiperSlide>
                        <SwiperSlide>
                            <figure className="clients-logo-box">
                                <Link href="/testimonial"><Image src="/assets/images/clients/clients-logo-21.png" alt="Image" width={170} height={130} priority /></Link>
                            </figure>
                        </SwiperSlide>
                        <SwiperSlide>
                            <figure className="clients-logo-box">
                                <Link href="/testimonial"><Image src="/assets/images/clients/clients-logo-22.png" alt="Image" width={170} height={130} priority /></Link>
                            </figure>
                        </SwiperSlide>
                        <SwiperSlide>
                            <figure className="clients-logo-box">
                                <Link href="/testimonial"><Image src="/assets/images/clients/clients-logo-23.png" alt="Image" width={170} height={130} priority /></Link>
                            </figure>
                        </SwiperSlide>

                    </Swiper>
                    <div className="swiper-nav">
                        <div className="swiper-prev"><span className="flaticon-left-arrow-1"></span></div>
                        <div className="swiper-next"><span className="flaticon-right-arrow"></span></div>
                    </div>
                </div>
            </div>
        </section>
    )
}
