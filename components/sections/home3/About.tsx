
import Image from "next/image";
import Link from "next/link";

export default function About() {
  return (
    <>
        <section className="about-style-three bg-color-2">
            <div className="image-layer" style={{ backgroundImage: "url(assets/images/background/about-bg-1.jpg)" }}></div>
            <div className="auto-container">
                <div className="row clearfix">
                    <div className="col-xl-6 col-lg-12 col-sm-12 offset-xl-6 content-column">
                        <div id="content_block_1">
                            <div className="content-box">
                                <div className="sec-title">
                                    <span className="top-title">ABOUT OUR JOURNEY</span>
                                    <h2>Empowering Growth Since 2011</h2>
                                </div>
                                <div className="inner-box">
                                    <p>We provide high-impact talent acquisition and HR consulting services tailored to modern enterprise requirements. Our proactive approach helps companies build resilient, productive, and future-ready teams across all sectors.</p>
                                    <ul className="list clearfix">
                                        <li>
                                            <figure className="icon-box"><Image src="/assets/images/icons/icon-42.png" alt="Icon" width={65} height={65} priority /></figure>
                                            <h3>Technical Screening</h3>
                                        </li>
                                        <li>
                                            <figure className="icon-box"><Image src="/assets/images/icons/icon-43.png" alt="Icon" width={65} height={65} priority /></figure>
                                            <h3>Executive Search</h3>
                                        </li>
                                    </ul>
                                    <div className="link"><Link href="/about" className="theme-btn-two">Learn More</Link></div>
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
