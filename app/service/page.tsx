
import Image from "next/image";
import Link from "next/link";
import Layout from "@/components/layout/Layout";
import Contact from "@/components/sections/innersection/Contact";

export default function Service_Pag() {

    return (
        <Layout headerStyle={3} footerStyle={3} breadcrumbTitle="Our Solutions" breadcrumbTitleTwo="Strategic Workforce & Talent Acquisition Services Built For Scale" breadcrumbTitleThree="Solutions">
            
            <section className="service-section service-page">
                <div className="anim-icon">
                    <div className="icon-1" style={{ backgroundImage: "url(/assets/images/icons/anim-icon-1.png)" }}></div>
                    <div className="icon-2"></div>
                </div>
                <div className="auto-container">
                    <div className="sec-title centred">
                        <span className="top-title">Our Solutions</span>
                        <h2>Inspiring Staffing Solutions</h2>
                        <p>Strategic solutions designed to match your specific corporate operational needs.</p>
                    </div>
                    <div className="row clearfix">
                        <div className="col-lg-4 col-md-6 col-sm-12 service-block">
                            <div className="service-block-one">
                                <div className="inner-box">
                                    <figure className="image-box"><Image src="/assets/images/service/service-1.jpg" alt="Image" width={370} height={300} priority /></figure>
                                    <div className="lower-content">
                                        <div className="content-box">
                                            <div className="inner">
                                                <figure className="icon-box"><Image src="/assets/images/icons/icon-4.png" alt="Image" width={62} height={62} priority /></figure>
                                                <h4>Temporary</h4>
                                            </div>
                                            <div className="link"><Link href="/contact">More Details</Link></div>
                                        </div>
                                        <div className="overlay-content">
                                            <p>Delivering agile workforce solutions designed for project-based demands and peak efficiency.</p>
                                            <Link href="/contact"><i className="flaticon-right-arrow"></i>More details</Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6 col-sm-12 service-block">
                            <div className="service-block-one">
                                <div className="inner-box">
                                    <figure className="image-box"><Image src="/assets/images/service/service-2.jpg" alt="Image" width={370} height={300} priority /></figure>
                                    <div className="lower-content">
                                        <div className="content-box">
                                            <div className="inner">
                                                <figure className="icon-box"><Image src="/assets/images/icons/icon-5.png" alt="Image" width={62} height={62} priority /></figure>
                                                <h4>Direct Hire</h4>
                                            </div>
                                            <div className="link"><Link href="/contact">More Details</Link></div>
                                        </div>
                                        <div className="overlay-content">
                                            <p>Connecting top-tier professionals directly with organizations for permanent operational success.</p>
                                            <Link href="/contact"><i className="flaticon-right-arrow"></i>More details</Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6 col-sm-12 service-block">
                            <div className="service-block-one">
                                <div className="inner-box">
                                    <figure className="image-box"><Image src="/assets/images/service/service-3.jpg" alt="Image" width={370} height={300} priority /></figure>
                                    <div className="lower-content">
                                        <div className="content-box">
                                            <div className="inner">
                                                <figure className="icon-box"><Image src="/assets/images/icons/icon-6.png" alt="Image" width={62} height={62} priority /></figure>
                                                <h4>Contract</h4>
                                            </div>
                                            <div className="link"><Link href="/contact">More Details</Link></div>
                                        </div>
                                        <div className="overlay-content">
                                            <p>Flexible, long-term talent engagements tailored to specialized skill requirements.</p>
                                            <Link href="/contact"><i className="flaticon-right-arrow"></i>More details</Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6 col-sm-12 service-block">
                            <div className="service-block-one">
                                <div className="inner-box">
                                    <figure className="image-box"><Image src="/assets/images/service/service-4.jpg" alt="Image" width={370} height={300} priority /></figure>
                                    <div className="lower-content">
                                        <div className="content-box">
                                            <div className="inner">
                                                <figure className="icon-box"><Image src="/assets/images/icons/icon-61.png" alt="Image" width={62} height={62} priority /></figure>
                                                <h4>Payrolling</h4>
                                            </div>
                                            <div className="link"><Link href="/contact">More Details</Link></div>
                                        </div>
                                        <div className="overlay-content">
                                            <p>Streamlined salary processing and legal compliance management for scalable team structures.</p>
                                            <Link href="/contact"><i className="flaticon-right-arrow"></i>More details</Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6 col-sm-12 service-block">
                            <div className="service-block-one">
                                <div className="inner-box">
                                    <figure className="image-box"><Image src="/assets/images/service/service-5.jpg" alt="Image" width={370} height={300} priority /></figure>
                                    <div className="lower-content">
                                        <div className="content-box">
                                            <div className="inner">
                                                <figure className="icon-box"><Image src="/assets/images/icons/icon-62.png" alt="Image" width={62} height={62} priority /></figure>
                                                <h4>Training</h4>
                                            </div>
                                            <div className="link"><Link href="/contact">More Details</Link></div>
                                        </div>
                                        <div className="overlay-content">
                                            <p>Targeted workforce development programs to upskill teams and boost operational performance.</p>
                                            <Link href="/contact"><i className="flaticon-right-arrow"></i>More details</Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6 col-sm-12 service-block">
                            <div className="service-block-one">
                                <div className="inner-box">
                                    <figure className="image-box"><Image src="/assets/images/service/service-6.jpg" alt="Image" width={370} height={300} priority /></figure>
                                    <div className="lower-content">
                                        <div className="content-box">
                                            <div className="inner">
                                                <figure className="icon-box"><Image src="/assets/images/icons/icon-63.png" alt="Image" width={62} height={62} priority /></figure>
                                                <h4>Executive Search</h4>
                                            </div>
                                            <div className="link"><Link href="/contact">More Details</Link></div>
                                        </div>
                                        <div className="overlay-content">
                                            <p>Specialized leadership talent acquisition focused on strategic impact and enterprise vision.</p>
                                            <Link href="/contact"><i className="flaticon-right-arrow"></i>More details</Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            

            <section className="hiring-section">
                <div className="image-layer">
                    <figure className="image-1"><Image src="/assets/images/resource/hiring-1.png" alt="Image" width={165} height={175} priority /></figure>
                    <figure className="image-2"><Image src="/assets/images/resource/hiring-2.png" alt="Image" width={165} height={175} priority /></figure>
                </div>
                <div className="outer-container clearfix">
                    <div className="left-column pull-left clearfix">
                        <div className="inner-box pull-right">
                            <div className="icon-box"><i className="flaticon-factory"></i></div>
                            <h2>Industries Hiring</h2>
                            <p>Tailored staffing strategies engineered to fulfill the technical demands of specific commercial sectors.</p>
                            <Link href="/contact">Industries</Link>
                        </div>
                    </div>
                    <div className="right-column pull-right clearfix">
                        <div className="inner-box pull-left">
                            <div className="icon-box"><i className="flaticon-working-man"></i></div>
                            <h2>Professions Hiring</h2>
                            <p>Precision sourcing for specialized corporate roles across engineering, management, and technology.</p>
                            <Link href="/contact">Professions</Link>
                        </div>
                    </div>
                </div>
            </section>

            <Contact/>

        </Layout>
    )
}
