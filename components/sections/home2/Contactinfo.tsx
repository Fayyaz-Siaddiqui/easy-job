import Image from "next/image";
import Link from "next/link";

export default function ContactInfo() {
  return (
    <>
        <section className="contactinfo-section bg-color-2">
            <div className="image-column" style={{ backgroundImage: "url(/assets/images/background/contact-bg-1.jpg)" }}></div>
            <div className="pattern-layer" style={{ backgroundImage: "url(/assets/images/shape/pattern-24.png)" }}></div>
            <div className="auto-container">
                <div className="row align-items-center clearfix">
                    <div className="col-xl-4 col-lg-12 col-sm-12 content-column">
                        <div id="content_block_6">
                            <div className="content-box">
                                <div className="sec-title">
                                    <span className="top-title">Endless Opportunities</span>
                                    <h2>Touch With Us</h2>
                                </div>
                                <ul className="info-list clearfix">
                                    <li>
                                        <figure className="icon-box"><Image src="/assets/images/icons/icon-39.png" alt="Icon" width={62} height={62} priority /></figure>
                                        <div className="inner">
                                            <h4>Location</h4>
                                            <p>United States <br />866 Wilshire, 2nd Street <br />Los Angeles 90024.</p>
                                        </div>
                                    </li>
                                    <li>
                                        <figure className="icon-box"><Image src="/assets/images/icons/icon-40.png" alt="Icon" width={62} height={62} priority /></figure>
                                        <div className="inner">
                                            <h4>Call or Email</h4>
                                            <p>
                                                <Link href="tel:8004561234">(800) 456-1234</Link><br />
                                                <Link href="mailto:contact@example.com">contact@example.com</Link>
                                            </p>
                                        </div>
                                    </li>
                                    <li>
                                        <figure className="icon-box"><Image src="/assets/images/icons/icon-41.png" alt="Icon" width={62} height={62} priority /></figure>
                                        <div className="inner">
                                            <h4>Office Hrs</h4>
                                            <p>Mon - Sat: 9.00am to 7.00pm<br />Sunday: Closed</p>
                                        </div>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    <div className="col-xl-5 col-lg-12 col-sm-12 map-column">
                        <div className="map-inner">
                            <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2643.6895046810805!2d-122.52642526124438!3d38.00014098339506!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085976736097a2f%3A0xbe014d20e6e22654!2sSan Rafael%2C California%2C Hoa Kỳ!5e0!3m2!1svi!2s!4v1678975266976!5m2!1svi!2s" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </>
  )
}
