import Link from "next/link";
import Image from "next/image";

export default function Chooseus() {
  return (
    <>
        <section className="chooseus-section alternet-2">
            <div className="auto-container">
                <div className="title-inner clearfix">
                    <div className="sec-title pull-left">
                        <span className="top-title">OUR VALUE PROPOSITION</span>
                        <h2>Reason for Choosing Us</h2>
                    </div>
                    <div className="text pull-right">
                        <p>We streamline your hiring pipeline with data-driven recruitment strategies, saving time and maximizing ROI.</p>
                    </div>
                </div>
                <div className="row clearfix">
                    <div className="col-lg-3 col-md-6 col-sm-12 chooseus-block">
                        <div className="chooseus-block-one wow fadeInUp animated animated" data-wow-delay="00ms" data-wow-duration="1500ms">
                            <div className="inner-box">
                                <figure className="icon-box"><Image src="/assets/images/icons/icon-44.png" alt="Image" width={50} height={62} priority /></figure>
                                <h3>Certified Companies</h3>
                                <p>Experienced advisors delivering seamless HR alignment.</p>
                                <Link href="/contact"><i className="flaticon-right-arrow"></i>More Details</Link>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-3 col-md-6 col-sm-12 chooseus-block">
                        <div className="chooseus-block-one wow fadeInUp animated animated" data-wow-delay="200ms" data-wow-duration="1500ms">
                            <div className="inner-box">
                                <figure className="icon-box"><Image src="/assets/images/icons/icon-45.png" alt="Image" width={62} height={62} priority /></figure>
                                <h3>Save Your Time</h3>
                                <p>Fast-track your hiring process with pre-screened talent.</p>
                                <Link href="/contact"><i className="flaticon-right-arrow"></i>More Details</Link>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-3 col-md-6 col-sm-12 chooseus-block">
                        <div className="chooseus-block-one wow fadeInUp animated animated" data-wow-delay="400ms" data-wow-duration="1500ms">
                            <div className="inner-box">
                                <figure className="icon-box"><Image src="/assets/images/icons/icon-46.png" alt="Image" width={62} height={62} priority /></figure>
                                <h3>Save Your Money</h3>
                                <p>Optimize recruitment costs through smart sourcing models.</p>
                                <Link href="/contact"><i className="flaticon-right-arrow"></i>More Details</Link>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-3 col-md-6 col-sm-12 chooseus-block">
                        <div className="chooseus-block-one wow fadeInUp animated animated" data-wow-delay="600ms" data-wow-duration="1500ms">
                            <div className="inner-box">
                                <figure className="icon-box"><Image src="/assets/images/icons/icon-47.png" alt="Image" width={62} height={62} priority /></figure>
                                <h3>Broad Network</h3>
                                <p>Access an extensive global database of skilled professionals.</p>
                                <Link href="/contact"><i className="flaticon-right-arrow"></i>More Details</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </>
  )
}
