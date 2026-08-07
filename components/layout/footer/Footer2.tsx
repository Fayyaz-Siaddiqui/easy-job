"use client";
import Image from "next/image";
import Link from "next/link"
import CustomSelect from "@/components/elements/CustomSelect";
export default function Footer2(){

    const options = [
        { value: "0", label: "Hiring Employees" },
        { value: "1", label: "Temporary Staffing" },
        { value: "2", label: "Direct Hire" },
        { value: "3", label: "Contract To Hire" },
        { value: "4", label: "Training" },
    ];

    const handleSelectChange = (value: string) => {
        console.log("Selected value:", value);
    };

    return(
        <>
        <footer className="main-footer style-two bg-color-1">
            <div className="auto-container">
                <div className="footer-top">
                    <div className="widget-section">
                        <div className="row clearfix">
                            <div className="col-lg-3 col-md-6 col-sm-12 footer-column">
                                <div className="footer-widget about-widget">
                                    <div className="widget-title">
                                        <h3>About Company</h3>
                                    </div>
                                    <div className="text">
                                        <p>Business it will frequently occurs pleasures have to be repudiated & annoyances accepted ... <i className="fas fa-arrow-up"></i></p>
                                    </div>
                                    <form action="contact.html" method="post" className="subscribe-form">
                                        <div className="form-group">
                                            <input type="email" name="email" placeholder="Enter Your Email ..." required />
                                            <button type="submit"><i className="flaticon-right-arrow"></i>Subscribe US</button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                            <div className="col-lg-3 col-md-6 col-sm-12 footer-column">
                                <div className="footer-widget links-widget">
                                    <div className="widget-title">
                                        <h3>Useful Links</h3>
                                    </div>
                                    <ul className="links-list clearfix">
                                        <li><Link href="/about">About Us</Link></li>
                                        <li><Link href="/overview">Resources</Link></li>
                                        <li><Link href="/service">Our Solutions</Link></li>
                                        <li><Link href="/testimonial">Testimonials</Link></li>
                                        <li><Link href="/overview">Employers</Link></li>
                                        <li><Link href="/">How It&apos;s Work</Link></li>
                                        <li><Link href="/">Job Seekers</Link></li>
                                        <li><Link href="/">Industries</Link></li>
                                        <li><Link href="/team">Leadership</Link></li>
                                        <li><Link href="/contact">Contact Us</Link></li>
                                    </ul>
                                </div>
                            </div>
                            <div className="col-lg-6 col-md-12 col-sm-12 footer-column">
                                <div className="footer-widget callback-widget">
                                    <div className="pattern-layer">
                                        <div className="pattern-1" style={{ backgroundImage: "url(/assets/images/shape/pattern-25.png)" }}></div>
                                        <div className="pattern-2"></div>
                                        <div className="pattern-3"></div>
                                        <div className="pattern-4" style={{ backgroundImage: "url(/assets/images/shape/pattern-23.png)" }}></div>
                                    </div>
                                    <div className="widget-content">
                                        <form action="/" method="post" className="callback-form">
                                            <div className="row clearfix">
                                                <div className="col-lg-6 col-md-6 col-sm-12 form-group">
                                                    <input type="text" name="name" placeholder="Name*" required />
                                                </div>
                                                <div className="col-lg-6 col-md-6 col-sm-12 form-group">
                                                    <input type="email" name="email" placeholder="Email*" required />
                                                </div>
                                                <div className="col-lg-6 col-md-6 col-sm-12 form-group">
                                                    <input type="text" name="phone" placeholder="Phone*" required />
                                                </div>
                                                <div className="col-lg-6 col-md-6 col-sm-12 form-group">
                                                    <div className="select-box">
                                                        <CustomSelect
                                                            options={options}
                                                            placeholder="Choose an Option"
                                                            onChange={handleSelectChange}
                                                        />
                                                    </div>
                                                </div>
                                                <div className="col-lg-12 col-md-12 col-sm-12 form-group">
                                                    <button type="submit" className="theme-btn-one">Get Call Back</button>
                                                </div>
                                            </div>
                                        </form>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="footer-bottom clearfix">
                    <div className="copyright pull-left">
                        <figure className="footer-logo"><Link href="/"><Image src="/assets/images/footer-logo.png" alt="Image" width={149} height={45} priority /></Link></figure>
                        <p>Copyrights &copy; {new Date().getFullYear()}<br />Staffing Partner, All Rights Reserved.</p>
                    </div>
                    <ul className="social-links pull-right">
                        <li><Link href="/"><i className="fab fa-facebook-f"></i></Link></li>
                        <li><Link href="/"><i className="fab fa-twitter"></i></Link></li>
                        <li><Link href="/"><i className="fab fa-google-plus-g"></i></Link></li>
                        <li><Link href="/"><i className="fab fa-youtube"></i></Link></li>
                    </ul>
                </div>
            </div>
        </footer>
        </>
    )
}