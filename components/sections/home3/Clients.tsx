'use client'
import { Autoplay, Navigation, Pagination } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import Image from "next/image";
import Link from "next/link";
const swiperOptions = {
    modules: [Autoplay, Pagination, Navigation],
    slidesPerView: 6,
    spaceBetween: 0,
    autoplay: {
        delay: 5000,
        disableOnInteraction: false,
    },
    loop: true,

    breakpoints: {
        320: {
            slidesPerView: 1,
        },
        575: {
            slidesPerView: 2,
        },
        767: {
            slidesPerView: 3,
        },
        991: {
            slidesPerView: 4,
        },
        1199: {
            slidesPerView: 5,
        },
        1920: {
            slidesPerView: 6,
        },
    }
}

export default function Clients() {
  return (
    <>
        <section className="clients-section alternet-2">
            <div className="outer-container">
                <Swiper {...swiperOptions} className="clients-carousel">
                    <SwiperSlide>
                        <figure className="clients-logo-box">
                            <Link href="/"><Image src="/assets/images/clients/clients-logo-13.png" alt="Image" width={135} height={80} priority /></Link>
                            <span className="logo-title"><Link href="/">Visit Website</Link></span>
                        </figure>
                    </SwiperSlide>
                    <SwiperSlide>
                        <figure className="clients-logo-box">
                            <Link href="/"><Image src="/assets/images/clients/clients-logo-14.png" alt="Image" width={135} height={80} priority /></Link>
                            <span className="logo-title"><Link href="/">Visit Website</Link></span>
                        </figure>
                    </SwiperSlide>
                    <SwiperSlide>
                        <figure className="clients-logo-box">
                            <Link href="/"><Image src="/assets/images/clients/clients-logo-15.png" alt="Image" width={135} height={80} priority /></Link>
                            <span className="logo-title"><Link href="/">Visit Website</Link></span>
                        </figure>
                    </SwiperSlide>
                    <SwiperSlide>
                        <figure className="clients-logo-box">
                            <Link href="/"><Image src="/assets/images/clients/clients-logo-16.png" alt="Image" width={135} height={80} priority /></Link>
                            <span className="logo-title"><Link href="/">Visit Website</Link></span>
                        </figure>
                    </SwiperSlide>
                    <SwiperSlide>
                        <figure className="clients-logo-box">
                            <Link href="/"><Image src="/assets/images/clients/clients-logo-17.png" alt="Image" width={135} height={80} priority /></Link>
                            <span className="logo-title"><Link href="/">Visit Website</Link></span>
                        </figure>
                    </SwiperSlide>
                    <SwiperSlide>
                        <figure className="clients-logo-box">
                            <Link href="/"><Image src="/assets/images/clients/clients-logo-18.png" alt="Image" width={135} height={80} priority /></Link>
                            <span className="logo-title"><Link href="/">Visit Website</Link></span>
                        </figure>
                    </SwiperSlide>
                    <SwiperSlide>
                        <figure className="clients-logo-box">
                            <Link href="/"><Image src="/assets/images/clients/clients-logo-13.png" alt="Image" width={135} height={80} priority /></Link>
                            <span className="logo-title"><Link href="/">Visit Website</Link></span>
                        </figure>
                    </SwiperSlide>
                    <SwiperSlide>
                        <figure className="clients-logo-box">
                            <Link href="/"><Image src="/assets/images/clients/clients-logo-14.png" alt="Image" width={135} height={80} priority /></Link>
                            <span className="logo-title"><Link href="/">Visit Website</Link></span>
                        </figure>
                    </SwiperSlide>
                    <SwiperSlide>
                        <figure className="clients-logo-box">
                            <Link href="/"><Image src="/assets/images/clients/clients-logo-15.png" alt="Image" width={135} height={80} priority /></Link>
                            <span className="logo-title"><Link href="/">Visit Website</Link></span>
                        </figure>
                    </SwiperSlide>
                    <SwiperSlide>
                        <figure className="clients-logo-box">
                            <Link href="/"><Image src="/assets/images/clients/clients-logo-16.png" alt="Image" width={135} height={80} priority /></Link>
                            <span className="logo-title"><Link href="/">Visit Website</Link></span>
                        </figure>
                    </SwiperSlide>
                    <SwiperSlide>
                        <figure className="clients-logo-box">
                            <Link href="/"><Image src="/assets/images/clients/clients-logo-17.png" alt="Image" width={135} height={80} priority /></Link>
                            <span className="logo-title"><Link href="/">Visit Website</Link></span>
                        </figure>
                    </SwiperSlide>
                    <SwiperSlide>
                        <figure className="clients-logo-box">
                            <Link href="/"><Image src="/assets/images/clients/clients-logo-18.png" alt="Image" width={135} height={80} priority /></Link>
                            <span className="logo-title"><Link href="/">Visit Website</Link></span>
                        </figure>
                    </SwiperSlide>
                </Swiper>
            </div>
        </section>
    </>
  )
}
