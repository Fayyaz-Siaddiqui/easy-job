'use client'
import { Autoplay, Navigation, Pagination } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import Layout from "@/components/layout/Layout";
import Image from "next/image";
import Link from "next/link";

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

export default function Team_Page() {

    return (
        <Layout headerStyle={1} footerStyle={4} breadcrumbTitle="Meet Our Team" breadcrumbTitleTwo="Thanks to our team, it is now possible for us to get the finest & services" breadcrumbTitleThree="About">
            
            <section className="team-style-three">
                <div className="auto-container">
                    <div className="sec-title centred">
                        <span className="top-title">Our leadership Team</span>
                        <h2>Board of Directors & Senior Executives</h2>
                        <p>Long established fact that a reader will be distracted by the <br />readable content of a page.</p>
                    </div>
                    <Swiper {...swiperOptions} className="three-item-carousel">
                        <SwiperSlide>
                            <div className="team-block-one">
                                <div className="inner-box">
                                    <figure className="image-box">
                                        <Image src="/assets/images/team/team-8.jpg" alt="Image" width={370} height={274} priority />
                                        <span className="singature">Our Champ</span>
                                        <div className="share-box">
                                            <p><i className="fas fa-share-alt"></i>Share</p>
                                            <ul className="social-links clearfix">
                                                <li><Link href="/team"><i className="fab fa-facebook-f"></i></Link></li>
                                                <li><Link href="/team"><i className="fab fa-twitter"></i></Link></li>
                                                <li><Link href="/team"><i className="fab fa-google-plus-g"></i></Link></li>
                                                <li><Link href="/team"><i className="fab fa-youtube"></i></Link></li>
                                            </ul>
                                        </div>
                                    </figure>
                                    <div className="lower-content">
                                        <h3><Link href="/team">Garrett Barnie</Link></h3>
                                        <span className="designation">Founder</span>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="team-block-one">
                                <div className="inner-box">
                                    <figure className="image-box">
                                        <Image src="/assets/images/team/team-9.jpg" alt="Image" width={370} height={274} priority />
                                        <span className="singature">Our Champ</span>
                                        <div className="share-box">
                                            <p><i className="fas fa-share-alt"></i>Share</p>
                                            <ul className="social-links clearfix">
                                                <li><Link href="/team"><i className="fab fa-facebook-f"></i></Link></li>
                                                <li><Link href="/team"><i className="fab fa-twitter"></i></Link></li>
                                                <li><Link href="/team"><i className="fab fa-google-plus-g"></i></Link></li>
                                                <li><Link href="/team"><i className="fab fa-youtube"></i></Link></li>
                                            </ul>
                                        </div>
                                    </figure>
                                    <div className="lower-content">
                                        <h3><Link href="/team">Joel Lou</Link></h3>
                                        <span className="designation">Vice President</span>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="team-block-one">
                                <div className="inner-box">
                                    <figure className="image-box">
                                        <Image src="/assets/images/team/team-10.jpg" alt="Image" width={370} height={274} priority />
                                        <span className="singature">Our Champ</span>
                                        <div className="share-box">
                                            <p><i className="fas fa-share-alt"></i>Share</p>
                                            <ul className="social-links clearfix">
                                                <li><Link href="/team"><i className="fab fa-facebook-f"></i></Link></li>
                                                <li><Link href="/team"><i className="fab fa-twitter"></i></Link></li>
                                                <li><Link href="/team"><i className="fab fa-google-plus-g"></i></Link></li>
                                                <li><Link href="/team"><i className="fab fa-youtube"></i></Link></li>
                                            </ul>
                                        </div>
                                    </figure>
                                    <div className="lower-content">
                                        <h3><Link href="/team">Isaac Herman</Link></h3>
                                        <span className="designation">Senior Consultant</span>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="team-block-one">
                                <div className="inner-box">
                                    <figure className="image-box">
                                        <Image src="/assets/images/team/team-8.jpg" alt="Image" width={370} height={274} priority />
                                        <span className="singature">Our Champ</span>
                                        <div className="share-box">
                                            <p><i className="fas fa-share-alt"></i>Share</p>
                                            <ul className="social-links clearfix">
                                                <li><Link href="/team"><i className="fab fa-facebook-f"></i></Link></li>
                                                <li><Link href="/team"><i className="fab fa-twitter"></i></Link></li>
                                                <li><Link href="/team"><i className="fab fa-google-plus-g"></i></Link></li>
                                                <li><Link href="/team"><i className="fab fa-youtube"></i></Link></li>
                                            </ul>
                                        </div>
                                    </figure>
                                    <div className="lower-content">
                                        <h3><Link href="/team">Garrett Barnie</Link></h3>
                                        <span className="designation">Founder</span>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="team-block-one">
                                <div className="inner-box">
                                    <figure className="image-box">
                                        <Image src="/assets/images/team/team-9.jpg" alt="Image" width={370} height={274} priority />
                                        <span className="singature">Our Champ</span>
                                        <div className="share-box">
                                            <p><i className="fas fa-share-alt"></i>Share</p>
                                            <ul className="social-links clearfix">
                                                <li><Link href="/team"><i className="fab fa-facebook-f"></i></Link></li>
                                                <li><Link href="/team"><i className="fab fa-twitter"></i></Link></li>
                                                <li><Link href="/team"><i className="fab fa-google-plus-g"></i></Link></li>
                                                <li><Link href="/team"><i className="fab fa-youtube"></i></Link></li>
                                            </ul>
                                        </div>
                                    </figure>
                                    <div className="lower-content">
                                        <h3><Link href="/team">Joel Lou</Link></h3>
                                        <span className="designation">Vice President</span>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="team-block-one">
                                <div className="inner-box">
                                    <figure className="image-box">
                                        <Image src="/assets/images/team/team-10.jpg" alt="Image" width={370} height={274} priority />
                                        <span className="singature">Our Champ</span>
                                        <div className="share-box">
                                            <p><i className="fas fa-share-alt"></i>Share</p>
                                            <ul className="social-links clearfix">
                                                <li><Link href="/team"><i className="fab fa-facebook-f"></i></Link></li>
                                                <li><Link href="/team"><i className="fab fa-twitter"></i></Link></li>
                                                <li><Link href="/team"><i className="fab fa-google-plus-g"></i></Link></li>
                                                <li><Link href="/team"><i className="fab fa-youtube"></i></Link></li>
                                            </ul>
                                        </div>
                                    </figure>
                                    <div className="lower-content">
                                        <h3><Link href="/team">Isaac Herman</Link></h3>
                                        <span className="designation">Senior Consultant</span>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                        <div className="owl-dot-style-two">
                            <div className="swiper-pagination"></div>
                        </div>

                    </Swiper>
                </div>
            </section>

            <section className="team-style-four bg-color-2">
                <div className="auto-container">
                    <div className="sec-title centred">
                        <span className="top-title">Our Executive Team</span>
                        <h2>Team Behind Our Successful Service</h2>
                        <p>Long established fact that a reader will be distracted by the <br />readable content of a page.</p>
                    </div>
                    <div className="row clearfix">
                        <div className="col-lg-3 col-md-6 col-sm-12 team-block">
                            <div className="team-block-one wow fadeInUp animated animated" data-wow-delay="00ms" data-wow-duration="1500ms">
                                <div className="inner-box">
                                    <figure className="image-box">
                                        <Image src="/assets/images/team/team-11.jpg" alt="Image" width={270} height={200} priority />
                                        <span className="singature">Our Champ</span>
                                        <div className="share-box">
                                            <p><i className="fas fa-share-alt"></i>Share</p>
                                            <ul className="social-links clearfix">
                                                <li><Link href="/team"><i className="fab fa-facebook-f"></i></Link></li>
                                                <li><Link href="/team"><i className="fab fa-twitter"></i></Link></li>
                                                <li><Link href="/team"><i className="fab fa-google-plus-g"></i></Link></li>
                                                <li><Link href="/team"><i className="fab fa-youtube"></i></Link></li>
                                            </ul>
                                        </div>
                                    </figure>
                                    <div className="lower-content">
                                        <h3><Link href="/team">Garrett Barnie</Link></h3>
                                        <span className="designation">Founder</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6 col-sm-12 team-block">
                            <div className="team-block-one wow fadeInUp animated animated" data-wow-delay="200ms" data-wow-duration="1500ms">
                                <div className="inner-box">
                                    <figure className="image-box">
                                        <Image src="/assets/images/team/team-12.jpg" alt="Image" width={270} height={200} priority />
                                        <span className="singature">Our Champ</span>
                                        <div className="share-box">
                                            <p><i className="fas fa-share-alt"></i>Share</p>
                                            <ul className="social-links clearfix">
                                                <li><Link href="/team"><i className="fab fa-facebook-f"></i></Link></li>
                                                <li><Link href="/team"><i className="fab fa-twitter"></i></Link></li>
                                                <li><Link href="/team"><i className="fab fa-google-plus-g"></i></Link></li>
                                                <li><Link href="/team"><i className="fab fa-youtube"></i></Link></li>
                                            </ul>
                                        </div>
                                    </figure>
                                    <div className="lower-content">
                                        <h3><Link href="/team">Joel Lou</Link></h3>
                                        <span className="designation">Consultant</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6 col-sm-12 team-block">
                            <div className="team-block-one wow fadeInUp animated animated" data-wow-delay="400ms" data-wow-duration="1500ms">
                                <div className="inner-box">
                                    <figure className="image-box">
                                        <Image src="/assets/images/team/team-13.jpg" alt="Image" width={270} height={200} priority />
                                        <span className="singature">Our Champ</span>
                                        <div className="share-box">
                                            <p><i className="fas fa-share-alt"></i>Share</p>
                                            <ul className="social-links clearfix">
                                                <li><Link href="/team"><i className="fab fa-facebook-f"></i></Link></li>
                                                <li><Link href="/team"><i className="fab fa-twitter"></i></Link></li>
                                                <li><Link href="/team"><i className="fab fa-google-plus-g"></i></Link></li>
                                                <li><Link href="/team"><i className="fab fa-youtube"></i></Link></li>
                                            </ul>
                                        </div>
                                    </figure>
                                    <div className="lower-content">
                                        <h3><Link href="/team">Garrett Barnie</Link></h3>
                                        <span className="designation">Consultant</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6 col-sm-12 team-block">
                            <div className="team-block-one wow fadeInUp animated animated" data-wow-delay="600ms" data-wow-duration="1500ms">
                                <div className="inner-box">
                                    <figure className="image-box">
                                        <Image src="/assets/images/team/team-14.jpg" alt="Image" width={270} height={200} priority />
                                        <span className="singature">Our Champ</span>
                                        <div className="share-box">
                                            <p><i className="fas fa-share-alt"></i>Share</p>
                                            <ul className="social-links clearfix">
                                                <li><Link href="/team"><i className="fab fa-facebook-f"></i></Link></li>
                                                <li><Link href="/team"><i className="fab fa-twitter"></i></Link></li>
                                                <li><Link href="/team"><i className="fab fa-google-plus-g"></i></Link></li>
                                                <li><Link href="/team"><i className="fab fa-youtube"></i></Link></li>
                                            </ul>
                                        </div>
                                    </figure>
                                    <div className="lower-content">
                                        <h3><Link href="/team">Joel Lou</Link></h3>
                                        <span className="designation">Consultant</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6 col-sm-12 team-block">
                            <div className="team-block-one wow fadeInUp animated animated" data-wow-delay="00ms" data-wow-duration="1500ms">
                                <div className="inner-box">
                                    <figure className="image-box">
                                        <Image src="/assets/images/team/team-15.jpg" alt="Image" width={270} height={200} priority />
                                        <span className="singature">Our Champ</span>
                                        <div className="share-box">
                                            <p><i className="fas fa-share-alt"></i>Share</p>
                                            <ul className="social-links clearfix">
                                                <li><Link href="/team"><i className="fab fa-facebook-f"></i></Link></li>
                                                <li><Link href="/team"><i className="fab fa-twitter"></i></Link></li>
                                                <li><Link href="/team"><i className="fab fa-google-plus-g"></i></Link></li>
                                                <li><Link href="/team"><i className="fab fa-youtube"></i></Link></li>
                                            </ul>
                                        </div>
                                    </figure>
                                    <div className="lower-content">
                                        <h3><Link href="/team">Isaac Herman</Link></h3>
                                        <span className="designation">Consultant</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6 col-sm-12 team-block">
                            <div className="team-block-one wow fadeInUp animated animated" data-wow-delay="200ms" data-wow-duration="1500ms">
                                <div className="inner-box">
                                    <figure className="image-box">
                                        <Image src="/assets/images/team/team-16.jpg" alt="Image" width={270} height={200} priority />
                                        <span className="singature">Our Champ</span>
                                        <div className="share-box">
                                            <p><i className="fas fa-share-alt"></i>Share</p>
                                            <ul className="social-links clearfix">
                                                <li><Link href="/team"><i className="fab fa-facebook-f"></i></Link></li>
                                                <li><Link href="/team"><i className="fab fa-twitter"></i></Link></li>
                                                <li><Link href="/team"><i className="fab fa-google-plus-g"></i></Link></li>
                                                <li><Link href="/team"><i className="fab fa-youtube"></i></Link></li>
                                            </ul>
                                        </div>
                                    </figure>
                                    <div className="lower-content">
                                        <h3><Link href="/team">Joel Lou</Link></h3>
                                        <span className="designation">Consultant</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6 col-sm-12 team-block">
                            <div className="team-block-one wow fadeInUp animated animated" data-wow-delay="400ms" data-wow-duration="1500ms">
                                <div className="inner-box">
                                    <figure className="image-box">
                                        <Image src="/assets/images/team/team-17.jpg" alt="Image" width={270} height={200} priority />
                                        <span className="singature">Our Champ</span>
                                        <div className="share-box">
                                            <p><i className="fas fa-share-alt"></i>Share</p>
                                            <ul className="social-links clearfix">
                                                <li><Link href="/team"><i className="fab fa-facebook-f"></i></Link></li>
                                                <li><Link href="/team"><i className="fab fa-twitter"></i></Link></li>
                                                <li><Link href="/team"><i className="fab fa-google-plus-g"></i></Link></li>
                                                <li><Link href="/team"><i className="fab fa-youtube"></i></Link></li>
                                            </ul>
                                        </div>
                                    </figure>
                                    <div className="lower-content">
                                        <h3><Link href="/team">Garrett Barnie</Link></h3>
                                        <span className="designation">Consultant</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6 col-sm-12 team-block">
                            <div className="team-block-one wow fadeInUp animated animated" data-wow-delay="600ms" data-wow-duration="1500ms">
                                <div className="inner-box">
                                    <figure className="image-box">
                                        <Image src="/assets/images/team/team-18.jpg" alt="Image" width={270} height={200} priority />
                                        <span className="singature">Our Champ</span>
                                        <div className="share-box">
                                            <p><i className="fas fa-share-alt"></i>Share</p>
                                            <ul className="social-links clearfix">
                                                <li><Link href="/team"><i className="fab fa-facebook-f"></i></Link></li>
                                                <li><Link href="/team"><i className="fab fa-twitter"></i></Link></li>
                                                <li><Link href="/team"><i className="fab fa-google-plus-g"></i></Link></li>
                                                <li><Link href="/team"><i className="fab fa-youtube"></i></Link></li>
                                            </ul>
                                        </div>
                                    </figure>
                                    <div className="lower-content">
                                        <h3><Link href="/team">Joel Lou</Link></h3>
                                        <span className="designation">Consultant</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

        </Layout>
    )
}
