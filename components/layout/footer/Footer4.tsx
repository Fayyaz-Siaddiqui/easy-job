import Link from "next/link"

export default function Footer4() {
    return (
        <>
        
            <footer className="main-footer bg-color-1">
                <div className="pattern-layer no-anim" style={{ backgroundImage: "url(/assets/images/shape/pattern-39.png)" }}></div>
                <div className="auto-container">
                    <div className="footer-top">
                        <div className="widget-section">
                            <div className="row clearfix">
                                <div className="col-lg-4 col-md-6 col-sm-12 footer-column">
                                    <div className="footer-widget about-widget">
                                        <div className="widget-title">
                                            <h3>Office</h3>
                                        </div>
                                        <div className="text">
                                            <p>It is a long established fact that a reader will distracted by the readable ... <i className="fas fa-arrow-up"></i></p>
                                            <p>United States <br />866 Wilshire, 2nd Street <br />Los Angeles 90024.</p>
                                        </div>
                                        <ul className="social-links clearfix">
                                            <li><h5>Connected:</h5></li>
                                            <li><Link href="/"><i className="fab fa-facebook-f"></i></Link></li>
                                            <li><Link href="/"><i className="fab fa-twitter"></i></Link></li>
                                            <li><Link href="/"><i className="fab fa-google-plus-g"></i></Link></li>
                                            <li><Link href="/"><i className="fab fa-youtube"></i></Link></li>
                                        </ul>
                                    </div>
                                </div>
                                <div className="col-lg-4 col-md-6 col-sm-12 footer-column">
                                    <div className="footer-widget links-widget">
                                        <div className="widget-title">
                                            <h3>Useful Links</h3>
                                        </div>
                                        <ul className="links-list clearfix">
                                            <li><Link href="/">About Us</Link></li>
                                            <li><Link href="/">Resources</Link></li>
                                            <li><Link href="/">Our Solutions</Link></li>
                                            <li><Link href="/">Testimonials</Link></li>
                                            <li><Link href="/">Employers</Link></li>
                                            <li><Link href="/">How It&apos;s Work</Link></li>
                                            <li><Link href="/">Job Seekers</Link></li>
                                            <li><Link href="/">Industries</Link></li>
                                            <li><Link href="/">Leadership</Link></li>
                                            <li><Link href="/">Contact Us</Link></li>
                                        </ul>
                                    </div>
                                </div>
                                <div className="col-lg-4 col-md-6 col-sm-12 footer-column">
                                    <div className="footer-widget contact-widget">
                                        <div className="single-info-box">
                                            <div className="widget-title">
                                                <h3>For Employers</h3>
                                            </div>
                                            <ul className="info-box clearfix">
                                                <li><Link href="tel:8004561234">(800) 456-1234</Link></li>
                                                <li><Link href="mailto:businesspartner@example.com">businesspartner@example.com</Link></li>
                                            </ul>
                                        </div>
                                        <div className="single-info-box">
                                            <div className="widget-title">
                                                <h3>For Employees</h3>
                                            </div>
                                            <ul className="info-box clearfix">
                                                <li><Link href="tel:8004560123">(800) 789-0123</Link></li>
                                                <li><Link href="mailto:careeroption@example.com">careeroption@example.com</Link></li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="footer-subscribe">
                        <div className="text centred"><h3>Subscribe Us & Get Our Recruitment Updates in Your Inbox</h3></div>
                        <form action="contact.html" method="post" className="subscribe-form">
                            <div className="form-group">
                                <input type="email" name="email" placeholder="Enter your email address here ..." required />
                                <button type="submit"><i className="flaticon-right-arrow"></i>Subscribe US</button>
                            </div>
                        </form>
                    </div>
                    <div className="footer-bottom clearfix">
                        <div className="copyright pull-left"><p>&copy; {new Date().getFullYear()} <Link href="/">Eazy Recruitz</Link>, All Rights Reserved.</p></div>
                        <ul className="footer-nav pull-right clearfix">
                            <li><Link href="/privacy-policy">Privacy Policy</Link></li>
                            <li><Link href="/terms-and-conditions">Terms & Conditions</Link></li>
                            <li><Link href="/">Site Map</Link></li>
                        </ul>
                    </div>
                </div>
            </footer>

        </>
    )
}
