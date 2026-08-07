
import Layout from "@/components/layout/Layout";
import VideoModal from "@/components/elements/VideoPopup";
import Image from "next/image";
import Link from "next/link";
import Award from "@/components/sections/home1/Awards";

export default function About_Page() {

    return (
        <Layout headerStyle={3} footerStyle={3} breadcrumbTitle="About Us" breadcrumbTitleTwo="Transforming Talent Acquisition For Modern Enterprises" breadcrumbTitleThree="About">
            
            <section className="about-style-two" id="about">
                <div className="auto-container">
                    <div className="inner-container">
                        <div className="row clearfix">
                            <div className="col-lg-6 col-md-12 col-sm-12 content-column">
                                <div id="image_block_1">
                                    <div className="image-box">
                                        <div className="pattern-layer" style={{ backgroundImage: "url(/assets/images/shape/pattern-14.png)" }}></div>
                                        <div className="video-inner" style={{ backgroundImage: "url(/assets/images/resource/video-bg-1.jpg)" }}>
                                            
                                            
                                        </div>
                                        <figure className="image-1"><Image src="/assets/images/resource/about-2.jpg" alt="Image" width={470} height={365} priority /></figure>
                                        <figure className="image-2 wow slideInLeft animated animated" data-wow-delay="00ms"><Image src="/assets/images/resource/briefcase-1.png" alt="Image" width={234} height={200} priority /></figure>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-6 col-md-12 col-sm-12 content-column">
                                <div id="content_block_3">
                                    <div className="content-box">
                                        <div className="sec-title">
                                            <span className="top-title">About Our Agency</span>
                                            <h2>Reliable & Cost Efficiant Recruitment Agency</h2>
                                        </div>
                                        <div className="text">
                                            <p>Building seamless connections between top-tier candidates and leading organizations across diverse industries. We streamline your hiring lifecycle by delivering tailored talent solutions designed to foster sustainable growth, operational efficiency, and long-term success.</p>
                                        </div>
                                        <div className="author-box">
                                            <div className="author-text">
                                                <h3>Pathway for both employer and employee.</h3>
                                            </div>
                                            <div className="author-info">
                                                <figure className="author-thumb"><Image src="/assets/images/resource/author-1.png" alt="Image" width={60} height={60} priority /></figure>
                                                <h4>Daniel Primera</h4>
                                                <span className="designation">Founder</span>
                                                <figure className="signature"><Image src="/assets/images/icons/signature-1.png" alt="Image" width={150} height={70} priority /></figure>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="process-style-two alternet-2">
                <div className="auto-container">
                    <div className="inner-container">
                        <div className="pattern-layer" style={{ backgroundImage: "url(/assets/images/shape/pattern-36.png)" }}></div>
                        <div className="sec-title light centred">
                            <span className="top-title">How We Work</span>
                            <h2>Our Plan & Working Style</h2>
                        </div>
                        <div className="row clearfix">
                            <div className="col-lg-4 col-md-12 col-sm-12 single-column">
                                <div className="single-item">
                                    <div className="inner-box">
                                        <span>Step</span>
                                        <h2>01...</h2>
                                        <figure className="icon-box"><Image src="/assets/images/icons/icon-51.png" alt="Icon" width={62} height={58} priority /></figure>
                                        <h3><Link href="/contact">Application Screening & Scheduling</Link></h3>
                                        <p>Rigorous initial evaluation to select candidates matching key role requirements.</p>
                                        <div className="link"><Link href="/contact"><i className="flaticon-right-arrow"></i>More Details</Link></div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-4 col-md-12 col-sm-12 single-column">
                                <div className="single-item">
                                    <div className="inner-box">
                                        <span>Step</span>
                                        <h2>02...</h2>
                                        <figure className="icon-box"><Image src="/assets/images/icons/icon-52.png" alt="Icon" width={58} height={58} priority /></figure>
                                        <h3><Link href="/contact">In-Depth Qualification Interviews</Link></h3>
                                        <p>Detailed technical and cultural interviews conducted by industry experts.</p>
                                        <div className="link"><Link href="/contact"><i className="flaticon-right-arrow"></i>More Details</Link></div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-4 col-md-12 col-sm-12 single-column">
                                <div className="single-item">
                                    <div className="inner-box">
                                        <span>Step</span>
                                        <h2>03...</h2>
                                        <figure className="icon-box"><Image src="/assets/images/icons/icon-53.png" alt="Icon" width={58} height={58} priority /></figure>
                                        <h3><Link href="/contact">Final Placement & Onboarding</Link></h3>
                                        <p>Smooth candidate integration into your operational team structure.</p>
                                        <div className="link"><Link href="/contact"><i className="flaticon-right-arrow"></i>More Details</Link></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="history-section">
                <figure className="image-layer"><Image src="/assets/images/resource/history-1.png" alt="Image" width={545} height={745} priority /></figure>
                <div className="auto-container">
                    <div className="row clearfix">
                        <div className="col-lg-4 col-md-12 col-sm-12 column">
                            <div className="sec-title">
                                <span className="top-title">OUR JOURNEY</span>
                                <h2>Taking a Look Back of Our History</h2>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-12 col-sm-12 column">
                            <div className="inner-box">
                                <figure className="image-box">
                                    <Image src="/assets/images/resource/history-1.jpg" alt="Image" width={340} height={340} priority />
                                    <div className="dots-box"></div>
                                </figure>
                                <div className="content-box">
                                    <div className="dots-box active"></div>
                                    <div className="year-box">
                                        <h3>2010</h3>
                                        <div className="pattern-1" style={{ backgroundImage: "url(assets/images/shape/pattern-37.png)" }}></div>
                                        <div className="pattern-2" style={{ backgroundImage: "url(/assets/images/shape/pattern-38.png)" }}></div>
                                    </div>
                                    <div className="text">
                                        <h3>Fast Growing Company</h3>
                                        <p>Expanded our service reach across multiple key corporate sectors, doubling our strategic client placement capacity nationwide.</p>
                                    </div>
                                </div>
                                <figure className="image-box ">
                                    <Image src="/assets/images/resource/history-3.jpg" alt="Image" width={340} height={340} priority />
                                    <div className="dots-box"></div>
                                </figure>
                                <div className="content-box mr-0">
                                    <div className="dots-box"></div>
                                    <div className="year-box">
                                        <h3>2014</h3>
                                        <div className="pattern-1" style={{ backgroundImage: "url(assets/images/shape/pattern-37.png)" }}></div>
                                        <div className="pattern-2" style={{ backgroundImage: "url(/assets/images/shape/pattern-38.png)" }}></div>
                                    </div>
                                    <div className="text">
                                        <h3>1000 Companies Tie-up</h3>
                                        <p>Crossed a landmark milestone by partnering with over 1,000 corporate clients to fulfill their continuous staffing needs.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-12 col-sm-12 column">
                            <div className="inner-box">
                                <div className="content-box">
                                    <div className="year-box">
                                        <h3>2008</h3>
                                        <div className="pattern-1" style={{ backgroundImage: "url(assets/images/shape/pattern-37.png)" }}></div>
                                        <div className="pattern-2" style={{ backgroundImage: "url(/assets/images/shape/pattern-38.png)" }}></div>
                                    </div>
                                    <div className="text">
                                        <h3>Started in Houston</h3>
                                        <p>Established our core agency operations with a focus on delivering transparent, high-value recruitment solutions for regional businesses.</p>
                                    </div>
                                </div>
                                <figure className="image-box"><Image src="/assets/images/resource/history-2.jpg" alt="Image" width={340} height={340} priority /></figure>
                                <div className="content-box">
                                    <div className="year-box">
                                        <h3>2011</h3>
                                        <div className="pattern-1" style={{ backgroundImage: "url(assets/images/shape/pattern-37.png)" }}></div>
                                        <div className="pattern-2" style={{ backgroundImage: "url(/assets/images/shape/pattern-38.png)" }}></div>
                                    </div>
                                    <div className="text">
                                        <h3>Best Staffing Talent Award </h3>
                                        <p>Recognized across the hiring industry for excellence in executive sourcing, placement accuracy, and client retention rates.</p>
                                    </div>
                                </div>
                                <figure className="image-box mr-0"><Image src="/assets/images/resource/history-4.jpg" alt="Image" width={340} height={340} priority /></figure>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* <section className="team-section bg-color-2">
                <div className="auto-container">
                    <div className="row clearfix">
                        <div className="col-lg-6 col-md-12 col-sm-12 experience-column">
                            <div id="content_block_5">
                                <div className="content-box">
                                    <div className="sec-title">
                                        <span className="top-title">Team Behind Us</span>
                                        <h2>Our Experience & Team</h2>
                                    </div>
                                    <div className="text">
                                        <p>Obligations of business it will frequently occur that pleasures have to be repudiated & annoyances accepted the wise man therefore always hold in these matters to this principle of selection.</p>
                                    </div>
                                    <div className="progress-inner">
                                        <div className="progress-box">
                                            <div className="bar">
                                                <div className="bar-inner count-bar" style={{ width: '52%' }}><div className="count-text">52%</div></div>
                                            </div>
                                            <h6>Temporary</h6>
                                        </div>
                                        <div className="progress-box">
                                            <div className="bar">
                                                <div className="bar-inner count-bar" style={{ width: '78%' }}><div className="count-text">78%</div></div>
                                            </div>
                                            <h6>Contract</h6>
                                        </div>
                                        <div className="progress-box">
                                            <div className="bar">
                                                <div className="bar-inner count-bar" style={{ width: '65%' }}><div className="count-text">65%</div></div>
                                            </div>
                                            <h6>Direct Hire</h6>
                                        </div>
                                        <div className="progress-box">
                                            <div className="bar">
                                                <div className="bar-inner count-bar" style={{ width: '89%' }}><div className="count-text">89%</div></div>
                                            </div>
                                            <h6>Payrolling</h6>
                                        </div>
                                    </div>
                                    <div className="link"><Link href="/"><i className="flaticon-right-arrow"></i>Meet All Team Members</Link></div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6 col-md-12 col-sm-12 inner-column">
                            <div className="row align-items-center clearfix">
                                <div className="col-lg-6 col-md-6 col-sm-12 team-block wow fadeInUp animated animated" data-wow-delay="00ms" data-wow-duration="1500ms">
                                    <div className="team-block-one">
                                        <div className="inner-box">
                                            <figure className="image-box">
                                                <Image src="/assets/images/team/team-1.jpg" alt="Image" width={270} height={200} priority />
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
                                    <div className="team-block-one">
                                        <div className="inner-box">
                                            <figure className="image-box">
                                                <Image src="/assets/images/team/team-2.jpg" alt="Image" width={270} height={200} priority />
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
                                                <h3><Link href="/">Isaac Herman</Link></h3>
                                                <span className="designation">VP, Finance</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-6 col-md-6 col-sm-12 team-block wow fadeInUp animated animated" data-wow-delay="300ms" data-wow-duration="1500ms">
                                    <div className="team-block-one">
                                        <div className="inner-box">
                                            <figure className="image-box">
                                                <Image src="/assets/images/team/team-3.jpg" alt="Image" width={270} height={200} priority />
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
                                                <span className="designation">Senior Consultant</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section> */}

            <Award/>

        </Layout>
    )
}
