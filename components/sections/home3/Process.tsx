
import Image from "next/image";
import Link from "next/link";

export default function Process() {
  return (
    <>
        <section className="process-style-two">
            <div className="auto-container">
                <div className="inner-container">
                    <div className="sec-title centred">
                        <span className="top-title">OUR PROCESS</span>
                        <h2>Our Plan & Working Style</h2>
                    </div>
                    <div className="row clearfix">
                        <div className="col-lg-4 col-md-12 col-sm-12 single-column">
                            <div className="single-item">
                                <div className="inner-box">
                                    <span>Step</span>
                                    <h2>01...</h2>
                                    <figure className="icon-box"><Image src="/assets/images/icons/icon-48.png" alt="Icon" width={62} height={58} priority /></figure>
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
                                    <figure className="icon-box"><Image src="/assets/images/icons/icon-49.png" alt="Icon" width={58} height={58} priority /></figure>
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
                                    <figure className="icon-box"><Image src="/assets/images/icons/icon-50.png" alt="Icon" width={58} height={58} priority /></figure>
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
    </>
  )
}
