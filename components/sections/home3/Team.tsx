
'use client'
import { Autoplay, Navigation, Pagination } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import Image from "next/image";
import Link from "next/link";
const swiperOptions = {
    modules: [Autoplay, Pagination, Navigation],
    slidesPerView: 4,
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

export default function Team() {
  return (
    <>
        <section className="team-style-two">
            <div className="pattern-layer" style={{ backgroundImage: "url(/assets/images/shape/pattern-33.png)" }}></div>
            <div className="auto-container">
                <div className="sec-title centred light">
                    <span className="top-title">Meet Our Team</span>
                    <h2>Team Behind Our Success</h2>
                </div>
                <Swiper {...swiperOptions} className="four-item-carousel">
                    <SwiperSlide>
                        <div className="team-block-one">
                            <div className="inner-box">
                                <figure className="image-box">
                                    <Image src="/assets/images/team/team-4.jpg" alt="Image" width={270} height={200} priority />
                                    <span className="singature">Our Champ</span>
                                    <div className="share-box">
                                        <p><i className="fas fa-share-alt"></i>Share</p>
                                        <ul className="social-links clearfix">
                                            <li><Link href="/"><i className="fab fa-facebook-f"></i></Link></li>
                                            <li><Link href="/"><i className="fab fa-twitter"></i></Link></li>
                                            <li><Link href="/"><i className="fab fa-google-plus-g"></i></Link></li>
                                            <li><Link href="/"><i className="fab fa-youtube"></i></Link></li>
                                        </ul>
                                    </div>
                                </figure>
                                <div className="lower-content">
                                    <h3><Link href="/">Garrett Barnie</Link></h3>
                                    <span className="designation">Founder</span>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="team-block-one">
                            <div className="inner-box">
                                <figure className="image-box">
                                    <Image src="/assets/images/team/team-5.jpg" alt="Image" width={270} height={200} priority />
                                    <span className="singature">Our Champ</span>
                                    <div className="share-box">
                                        <p><i className="fas fa-share-alt"></i>Share</p>
                                        <ul className="social-links clearfix">
                                            <li><Link href="/"><i className="fab fa-facebook-f"></i></Link></li>
                                            <li><Link href="/"><i className="fab fa-twitter"></i></Link></li>
                                            <li><Link href="/"><i className="fab fa-google-plus-g"></i></Link></li>
                                            <li><Link href="/"><i className="fab fa-youtube"></i></Link></li>
                                        </ul>
                                    </div>
                                </figure>
                                <div className="lower-content">
                                    <h3><Link href="/">Joel Lou</Link></h3>
                                    <span className="designation">Consultant</span>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="team-block-one">
                            <div className="inner-box">
                                <figure className="image-box">
                                    <Image src="/assets/images/team/team-6.jpg" alt="Image" width={270} height={200} priority />
                                    <span className="singature">Our Champ</span>
                                    <div className="share-box">
                                        <p><i className="fas fa-share-alt"></i>Share</p>
                                        <ul className="social-links clearfix">
                                            <li><Link href="/"><i className="fab fa-facebook-f"></i></Link></li>
                                            <li><Link href="/"><i className="fab fa-twitter"></i></Link></li>
                                            <li><Link href="/"><i className="fab fa-google-plus-g"></i></Link></li>
                                            <li><Link href="/"><i className="fab fa-youtube"></i></Link></li>
                                        </ul>
                                    </div>
                                </figure>
                                <div className="lower-content">
                                    <h3><Link href="/">Garrett Barnie</Link></h3>
                                    <span className="designation">Consultant</span>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="team-block-one">
                            <div className="inner-box">
                                <figure className="image-box">
                                    <Image src="/assets/images/team/team-6.jpg" alt="Image" width={270} height={200} priority />
                                    <span className="singature">Our Champ</span>
                                    <div className="share-box">
                                        <p><i className="fas fa-share-alt"></i>Share</p>
                                        <ul className="social-links clearfix">
                                            <li><Link href="/"><i className="fab fa-facebook-f"></i></Link></li>
                                            <li><Link href="/"><i className="fab fa-twitter"></i></Link></li>
                                            <li><Link href="/"><i className="fab fa-google-plus-g"></i></Link></li>
                                            <li><Link href="/"><i className="fab fa-youtube"></i></Link></li>
                                        </ul>
                                    </div>
                                </figure>
                                <div className="lower-content">
                                    <h3><Link href="/">Garrett Barnie</Link></h3>
                                    <span className="designation">Consultant</span>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="team-block-one">
                            <div className="inner-box">
                                <figure className="image-box">
                                    <Image src="/assets/images/team/team-5.jpg" alt="Image" width={270} height={200} priority />
                                    <span className="singature">Our Champ</span>
                                    <div className="share-box">
                                        <p><i className="fas fa-share-alt"></i>Share</p>
                                        <ul className="social-links clearfix">
                                            <li><Link href="/"><i className="fab fa-facebook-f"></i></Link></li>
                                            <li><Link href="/"><i className="fab fa-twitter"></i></Link></li>
                                            <li><Link href="/"><i className="fab fa-google-plus-g"></i></Link></li>
                                            <li><Link href="/"><i className="fab fa-youtube"></i></Link></li>
                                        </ul>
                                    </div>
                                </figure>
                                <div className="lower-content">
                                    <h3><Link href="/">Joel Lou</Link></h3>
                                    <span className="designation">Consultant</span>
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
