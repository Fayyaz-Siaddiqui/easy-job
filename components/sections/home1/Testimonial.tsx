'use client'
import { Autoplay, Navigation, Pagination } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import Image from "next/image";
const swiperOptions = {
    modules: [Autoplay, Pagination, Navigation],
    slidesPerView: 2,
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

export default function Testimonial() {
  return (
    <>
        <section className="testimonial-section bg-color-2">
            <div className="auto-container">
                <div className="sec-title">
                    <span className="top-title">Client Testimonials</span>
                    <h2>Highest Client Satisfaction Rate</h2>
                </div>
                <Swiper {...swiperOptions} className="testimonial-carousel">
                    <SwiperSlide>
                        <div className="testimonial-block-one">
                            <div className="inner-box">
                                <div className="border-shap" style={{ backgroundImage: "url(/assets/images/shape/border-1.png)" }}></div>
                                <figure className="quote-box"><Image src="/assets/images/icons/quote-1.png" alt="Image" width={34} height={27} priority /></figure>
                                <div className="author-box">
                                    <figure className="author-thumb"><Image src="/assets/images/resource/testimonial-1.png" alt="Image" width={60} height={60} priority /></figure>
                                    <ul className="rating clearfix">
                                        <li><i className="flaticon-star"></i></li>
                                        <li><i className="flaticon-star"></i></li>
                                        <li><i className="flaticon-star"></i></li>
                                        <li><i className="flaticon-star"></i></li>
                                        <li><i className="flaticon-star"></i></li>
                                    </ul>
                                    <h3>Evan Clement - <span>Manager, Cypertech</span></h3>
                                </div>
                                <div className="text">
                                    <p>[Eazy Recruitz] is very accurate when comes to helping you find a job and if that job finishes, They help you to find an another job placement!.</p>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="testimonial-block-one">
                            <div className="inner-box">
                                <div className="border-shap" style={{ backgroundImage: "url(/assets/images/shape/border-1.png)" }}></div>
                                <figure className="quote-box"><Image src="/assets/images/icons/quote-1.png" alt="Image" width={34} height={27} priority /></figure>
                                <div className="author-box">
                                    <figure className="author-thumb"><Image src="/assets/images/resource/testimonial-2.png" alt="Image" width={60} height={60} priority /></figure>
                                    <ul className="rating clearfix">
                                        <li><i className="flaticon-star"></i></li>
                                        <li><i className="flaticon-star"></i></li>
                                        <li><i className="flaticon-star"></i></li>
                                        <li><i className="flaticon-star"></i></li>
                                        <li><i className="flaticon-star"></i></li>
                                    </ul>
                                    <h3>Freddie Esther - <span>VP, Daily News</span></h3>
                                </div>
                                <div className="text">
                                    <p>I really appreciated the outstanding time, work, and effort that the entire staff put into finding me an excellent job placement. Thank you very much.</p>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="testimonial-block-one">
                            <div className="inner-box">
                                <div className="border-shap" style={{ backgroundImage: "url(/assets/images/shape/border-1.png)" }}></div>
                                <figure className="quote-box"><Image src="/assets/images/icons/quote-1.png" alt="Image" width={34} height={27} priority /></figure>
                                <div className="author-box">
                                    <figure className="author-thumb"><Image src="/assets/images/resource/testimonial-1.png" alt="Image" width={60} height={60} priority /></figure>
                                    <ul className="rating clearfix">
                                        <li><i className="flaticon-star"></i></li>
                                        <li><i className="flaticon-star"></i></li>
                                        <li><i className="flaticon-star"></i></li>
                                        <li><i className="flaticon-star"></i></li>
                                        <li><i className="flaticon-star"></i></li>
                                    </ul>
                                    <h3>Evan Clement - <span>Manager, Cypertech</span></h3>
                                </div>
                                <div className="text">
                                    <p>[Eazy Recruitz] is very accurate when comes to helping you find a job and if that job finishes, They help you to find an another job placement!.</p>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="testimonial-block-one">
                            <div className="inner-box">
                                <div className="border-shap" style={{ backgroundImage: "url(/assets/images/shape/border-1.png)" }}></div>
                                <figure className="quote-box"><Image src="/assets/images/icons/quote-1.png" alt="Image" width={34} height={27} priority /></figure>
                                <div className="author-box">
                                    <figure className="author-thumb"><Image src="/assets/images/resource/testimonial-2.png" alt="Image" width={60} height={60} priority /></figure>
                                    <ul className="rating clearfix">
                                        <li><i className="flaticon-star"></i></li>
                                        <li><i className="flaticon-star"></i></li>
                                        <li><i className="flaticon-star"></i></li>
                                        <li><i className="flaticon-star"></i></li>
                                        <li><i className="flaticon-star"></i></li>
                                    </ul>
                                    <h3>Freddie Esther - <span>VP, Daily News</span></h3>
                                </div>
                                <div className="text">
                                    <p>I really appreciated the outstanding time, work, and effort that the entire staff put into finding me an excellent job placement. Thank you very much.</p>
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
