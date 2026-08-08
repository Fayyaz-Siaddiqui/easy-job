'use client'
import { Autoplay, Navigation, Pagination } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import Image from "next/image";
const swiperOptions = {
    modules: [Autoplay, Pagination, Navigation],
    slidesPerView: 1,
    spaceBetween: 30,
    autoplay: {
        delay: 5000,
        disableOnInteraction: false,
    },
    loop: true,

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
            slidesPerView: 13,
            spaceBetween: 30,
        },
        1350: {
            slidesPerView: 3,
            spaceBetween: 30,
        },
    }
}

export default function Testimonial() {
  return (
    <>
        <section className="testimonial-style-three bg-color-2">
            <div className="pattern-layer" style={{ backgroundImage: "url(/assets/images/shape/pattern-34.png)" }}></div>
            <div className="auto-container">
                <div className="sec-title centred">
                    <span className="top-title">CLIENT REVIEWS</span>
                    <h2>Words From Our Partners</h2>
                </div>
                <Swiper {...swiperOptions} className="theme_carousel testimonial-carousel">
                    <SwiperSlide>
                        <div className="testimonial-block-three">
                            <div className="inner-box">
                                <div className="border-shap" style={{ backgroundImage: "url(/assets/images/shape/border-2.png)" }}></div>
                                <figure className="quote-box"><Image src="/assets/images/icons/quote-3.png" alt="Icon" width={51} height={40} priority /></figure>
                                <div className="author-box">
                                    <figure className="author-thumb"><Image src="/assets/images/resource/testimonial-3.webp" alt="Image" width={60} height={60} priority /></figure>
                                    <h3>Evan Clement</h3>
                                    <span className="designation">Manager, Cypertech</span>
                                </div>
                                <div className="text">
                                    <p>&quot;Their strategic approach transformed our recruitment lifecycle. Candidate quality and response speed surpassed all our internal targets.&quot;</p>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="testimonial-block-three">
                            <div className="inner-box">
                                <div className="border-shap" style={{ backgroundImage: "url(/assets/images/shape/border-2.png)" }}></div>
                                <figure className="quote-box"><Image src="/assets/images/icons/quote-3.png" alt="Icon" width={51} height={40} priority /></figure>
                                <div className="author-box">
                                    <figure className="author-thumb"><Image src="/assets/images/resource/testimonial-4.webp" alt="Image" width={60} height={60} priority /></figure>
                                    <h3>Freddie Esther</h3>
                                    <span className="designation">VP, Daily News</span>
                                </div>
                                <div className="text">
                                    <p>&quot;Finding executive tech talent was effortless with their network. Highly reliable partner for expanding specialized enterprise teams.&quot;</p>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="testimonial-block-three">
                            <div className="inner-box">
                                <div className="border-shap" style={{ backgroundImage: "url(/assets/images/shape/border-2.png)" }}></div>
                                <figure className="quote-box"><Image src="/assets/images/icons/quote-3.png" alt="Icon" width={51} height={40} priority /></figure>
                                <div className="author-box">
                                    <figure className="author-thumb"><Image src="/assets/images/resource/testimonial-5.webp" alt="Image" width={60} height={60} priority /></figure>
                                    <h3>Ivor Hector</h3>
                                    <span className="designation">Founder, Furturtatech</span>
                                </div>
                                <div className="text">
                                    <p>&quot;Exceptional professional standards and transparent communication throughout. They truly understand modern corporate hiring needs.&quot;</p>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="testimonial-block-three">
                            <div className="inner-box">
                                <div className="border-shap" style={{ backgroundImage: "url(/assets/images/shape/border-2.png)" }}></div>
                                <figure className="quote-box"><Image src="/assets/images/icons/quote-3.png" alt="Icon" width={51} height={40} priority /></figure>
                                <div className="author-box">
                                    <figure className="author-thumb"><Image src="/assets/images/resource/testimonial-3.webp" alt="Image" width={60} height={60} priority /></figure>
                                    <h3>Evan Clement</h3>
                                    <span className="designation">Manager, Cypertech</span>
                                </div>
                                <div className="text">
                                    <p>&quot;Their strategic approach transformed our recruitment lifecycle. Candidate quality and response speed surpassed all our internal targets.&quot;</p>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="testimonial-block-three">
                            <div className="inner-box">
                                <div className="border-shap" style={{ backgroundImage: "url(/assets/images/shape/border-2.png)" }}></div>
                                <figure className="quote-box"><Image src="/assets/images/icons/quote-3.png" alt="Icon" width={51} height={40} priority /></figure>
                                <div className="author-box">
                                    <figure className="author-thumb"><Image src="/assets/images/resource/testimonial-4.webp" alt="Image" width={60} height={60} priority /></figure>
                                    <h3>Freddie Esther</h3>
                                    <span className="designation">VP, Daily News</span>
                                </div>
                                <div className="text">
                                    <p>&quot;Finding executive tech talent was effortless with their network. Highly reliable partner for expanding specialized enterprise teams.&quot;</p>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="testimonial-block-three">
                            <div className="inner-box">
                                <div className="border-shap" style={{ backgroundImage: "url(/assets/images/shape/border-2.png)" }}></div>
                                <figure className="quote-box"><Image src="/assets/images/icons/quote-3.png" alt="Icon" width={51} height={40} priority /></figure>
                                <div className="author-box">
                                    <figure className="author-thumb"><Image src="/assets/images/resource/testimonial-5.webp" alt="Image" width={60} height={60} priority /></figure>
                                    <h3>Ivor Hector</h3>
                                    <span className="designation">Founder, Furturtatech</span>
                                </div>
                                <div className="text">
                                    <p>&quot;Exceptional professional standards and transparent communication throughout. They truly understand modern corporate hiring needs.&quot;</p>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                </Swiper>
            </div>
        </section>
    </>
  )
}
