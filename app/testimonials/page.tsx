
import Image from "next/image";
import Layout from "@/components/layout/Layout";
// import TestimonialClients from "@/components/sections/innersection/TestimonialClients";

export default function Testimonial_Page() {

    return (
        <Layout headerStyle={3} footerStyle={3} breadcrumbTitle="Testimonials" breadcrumbTitleTwo="Our Team Moves Faster, Keeping you Current on What's Hot" breadcrumbTitleThree="Employers">
            
            {/* <TestimonialClients/> */}

            <section className="testimonial-page-section">
                <div className="auto-container">
                    <div className="row clearfix">
                        <div className="col-lg-4 col-md-6 col-sm-12 testimonial-block">
                            <div className="testimonial-block-three">
                                <div className="inner-box">
                                    <div className="border-shap" style={{ backgroundImage: "url(assets/images/shape/border-2.png)" }}></div>
                                    <figure className="quote-box"><Image src="/assets/images/icons/quote-3.png" alt="Image" width={51} height={40} priority /></figure>
                                    <div className="author-box">
                                        <figure className="author-thumb"><Image src="/assets/images/resource/testimonial-3.png" alt="Image" width={60} height={60} priority /></figure>
                                        <h3>Evan Clement</h3>
                                        <span className="designation">Manager, Cypertech</span>
                                    </div>
                                    <div className="text">
                                        <p>Eazy Recruitz is very accurate when comes to helping you find a job and if that job finishes, They help you to find an another job placement!.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6 col-sm-12 testimonial-block">
                            <div className="testimonial-block-three">
                                <div className="inner-box">
                                    <div className="border-shap" style={{ backgroundImage: "url(assets/images/shape/border-3.png)" }}></div>
                                    <figure className="quote-box"><Image src="/assets/images/icons/quote-3.png" alt="Image" width={51} height={40} priority /></figure>
                                    <div className="author-box">
                                        <figure className="author-thumb"><Image src="/assets/images/resource/testimonial-4.png" alt="Image" width={60} height={60} priority /></figure>
                                        <h3>Freddie Esther</h3>
                                        <span className="designation">VP, Daily News</span>
                                    </div>
                                    <div className="text">
                                        <p>Eazy Recruitz Services has been an enormous help to me by continuing to support my company&apos;s Human Resources Department with qualified candidates.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6 col-sm-12 testimonial-block">
                            <div className="testimonial-block-three">
                                <div className="inner-box">
                                    <div className="border-shap" style={{ backgroundImage: "url(assets/images/shape/border-4.png)" }}></div>
                                    <figure className="quote-box"><Image src="/assets/images/icons/quote-3.png" alt="Image" width={51} height={40} priority /></figure>
                                    <div className="author-box">
                                        <figure className="author-thumb"><Image src="/assets/images/resource/testimonial-5.png" alt="Image" width={60} height={60} priority /></figure>
                                        <h3>Ivor Hector</h3>
                                        <span className="designation">Founder, Furturtatech</span>
                                    </div>
                                    <div className="text">
                                        <p>Thank you for the exceptional work in assisting us with our temporary positions. Eazy Recruitz outstanding follow-through during entire process. Extremely expedient in finding us the best qualified candidates.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6 col-sm-12 testimonial-block">
                            <div className="testimonial-block-three">
                                <div className="inner-box">
                                    <div className="border-shap" style={{ backgroundImage: "url(assets/images/shape/border-4.png)" }}></div>
                                    <figure className="quote-box"><Image src="/assets/images/icons/quote-3.png" alt="Image" width={51} height={40} priority /></figure>
                                    <div className="author-box">
                                        <figure className="author-thumb"><Image src="/assets/images/resource/testimonial-3.png" alt="Image" width={60} height={60} priority /></figure>
                                        <h3>Evan Clement</h3>
                                        <span className="designation">Manager, Cypertech</span>
                                    </div>
                                    <div className="text">
                                        <p>Thank you for the exceptional work in assisting us with our temporary positions. Eazy Recruitz outstanding follow-through during entire process. Extremely expedient in finding us the best qualified candidates.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6 col-sm-12 testimonial-block">
                            <div className="testimonial-block-three">
                                <div className="inner-box">
                                    <div className="border-shap" style={{ backgroundImage: "url(assets/images/shape/border-2.png)" }}></div>
                                    <figure className="quote-box"><Image src="/assets/images/icons/quote-3.png" alt="Image" width={51} height={40} priority /></figure>
                                    <div className="author-box">
                                        <figure className="author-thumb"><Image src="/assets/images/resource/testimonial-4.png" alt="Image" width={60} height={60} priority /></figure>
                                        <h3>Freddie Esther</h3>
                                        <span className="designation">VP, Daily News</span>
                                    </div>
                                    <div className="text">
                                        <p>I really appreciated the outstanding time, work and effort that the entire staff put into finding me an excellent
                                        job placement.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6 col-sm-12 testimonial-block">
                            <div className="testimonial-block-three">
                                <div className="inner-box">
                                    <div className="border-shap" style={{ backgroundImage: "url(assets/images/shape/border-3.png)" }}></div>
                                    <figure className="quote-box"><Image src="/assets/images/icons/quote-3.png" alt="Image" width={51} height={40} priority /></figure>
                                    <div className="author-box">
                                        <figure className="author-thumb"><Image src="/assets/images/resource/testimonial-5.png" alt="Image" width={60} height={60} priority /></figure>
                                        <h3>Ivor Hector</h3>
                                        <span className="designation">Founder, Furturtatech</span>
                                    </div>
                                    <div className="text">
                                        <p>Eazy Recruitz Services has been an enormous help to me by continuing to support my company&apos;s Human Resources Department with qualified candidates.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6 col-sm-12 testimonial-block">
                            <div className="testimonial-block-three">
                                <div className="inner-box">
                                    <div className="border-shap" style={{ backgroundImage: "url(assets/images/shape/border-3.png)" }}></div>
                                    <figure className="quote-box"><Image src="/assets/images/icons/quote-3.png" alt="Image" width={51} height={40} priority /></figure>
                                    <div className="author-box">
                                        <figure className="author-thumb"><Image src="/assets/images/resource/testimonial-3.png" alt="Image" width={60} height={60} priority /></figure>
                                        <h3>Evan Clement</h3>
                                        <span className="designation">Manager, Cypertech</span>
                                    </div>
                                    <div className="text">
                                        <p>Eazy Recruitz Services has been an enormous help to me by continuing to support my company&apos;s Human Resources Department with qualified candidates.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6 col-sm-12 testimonial-block">
                            <div className="testimonial-block-three">
                                <div className="inner-box">
                                    <div className="border-shap" style={{ backgroundImage: "url(assets/images/shape/border-4.png)" }}></div>
                                    <figure className="quote-box"><Image src="/assets/images/icons/quote-3.png" alt="Image" width={51} height={40} priority /></figure>
                                    <div className="author-box">
                                        <figure className="author-thumb"><Image src="/assets/images/resource/testimonial-4.png" alt="Image" width={60} height={60} priority /></figure>
                                        <h3>Freddie Esther</h3>
                                        <span className="designation">VP, Daily News</span>
                                    </div>
                                    <div className="text">
                                        <p>Thank you for the exceptional work in assisting us with our temporary positions. Eazy Recruitz outstanding follow-through during entire process. Extremely expedient in finding us the best qualified candidates.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6 col-sm-12 testimonial-block">
                            <div className="testimonial-block-three">
                                <div className="inner-box">
                                    <div className="border-shap" style={{ backgroundImage: "url(assets/images/shape/border-2.png)" }}></div>
                                    <figure className="quote-box"><Image src="/assets/images/icons/quote-3.png" alt="Image" width={51} height={40} priority /></figure>
                                    <div className="author-box">
                                        <figure className="author-thumb"><Image src="/assets/images/resource/testimonial-5.png" alt="Image" width={60} height={60} priority /></figure>
                                        <h3>Ivor Hector</h3>
                                        <span className="designation">Founder, Furturtatech</span>
                                    </div>
                                    <div className="text">
                                        <p>They are very helpful and have a heart to assist the business. I&apos;ve been very pleased with the cooperation & assistance from Eazy Recruitz.</p>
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
