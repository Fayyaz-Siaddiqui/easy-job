
import Image from "next/image";
import Link from "next/link";

export default function Team() {
  return (
    <>
        <section className="team-section">
            <div className="pattern-layer" style={{ backgroundImage: "url(/assets/images/shape/pattern-9.png)" }}></div>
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
        </section>
    </>
  )
}
