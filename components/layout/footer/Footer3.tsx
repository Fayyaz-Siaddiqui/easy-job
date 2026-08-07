import Image from "next/image";
import Link from "next/link"

export default function Footer3(){
    return(
        <>
        <footer className="main-footer style-three bg-color-1">
            <div className="auto-container">
                <div className="footer-top">
                    <div className="widget-section">
                        <div className="row clearfix">
                            <div className="col-lg-4 col-md-6 col-sm-12 footer-column">
                                <div className="footer-widget logo-widget">
                                    <figure className="footer-logo"><Link href="/"><Image src="/assets/images/footer-logo.png" alt="Logo" width={149} height={45} priority /></Link></figure>
                                    <div className="text">
                                        <p>Delivering cutting-edge HR consulting and talent placement solutions for growing businesses worldwide.</p>
                                    </div>
                                    <div className="upload-btn"><Link href="/"><i className="flaticon-cloud-computing"></i>Upload Resume</Link></div>
                                </div>
                            </div>
                            <div className="col-lg-4 col-md-6 col-sm-12 footer-column">
                                <div className="footer-widget links-widget">
                                    <div className="widget-title">
                                        <h3>Useful Links</h3>
                                    </div>
                                    <ul className="links-list clearfix">
                                        <li><Link href="/about">About Us</Link></li>
                                        {/* <li><Link href="/overview">Overview</Link></li> */}
                                        <li><Link href="/service">Services</Link></li>
                                        <li><Link href="/testimonial">Testimonials</Link></li>
                                        <li><Link href="/overview">Employers</Link></li>
                                        <li><Link href="/blog">Blog</Link></li>
                                        {/* <li><Link href="/">Job Seekers</Link></li>
                                        <li><Link href="/">Industries</Link></li>
                                        <li><Link href="/team">Leadership</Link></li> */}
                                        <li><Link href="/contact">Contact Us</Link></li>
                                    </ul>
                                </div>
                            </div>
                            <div className="col-lg-4 col-md-12 col-sm-12 footer-column">
                                <div className="footer-widget post-widget">
                                    <div className="widget-title">
                                        <h3>Recent Post</h3>
                                    </div>
                                    <div className="post-inner">
                                        <div className="post">
                                            <figure className="image-box"><Link href="/blog/5-effective-ways-to-hire-more-workers"><Image src="/assets/images/resource/footer-post-1.jpg" alt="Image" width={75} height={75} priority /></Link></figure>
                                            <span className="post-date">2 hrs Ago</span>
                                            <h5><Link href="/blog/5-effective-ways-to-hire-more-workers">5 Effective Ways to Hire More Workers</Link></h5>
                                        </div>
                                        <div className="post">
                                            <figure className="image-box"><Link href="/blog/does-my-business-need-a-director-of-training"><Image src="/assets/images/resource/footer-post-2.jpg" alt="Image" width={75} height={75} priority /></Link></figure>
                                            <span className="post-date">21st june, 2020</span>
                                            <h5><Link href="/blog/does-my-business-need-a-director-of-training">Does My Business Need Director of Training?</Link></h5>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="footer-bottom clearfix">
                    <div className="copyright pull-left"><p>&copy; {new Date().getFullYear()} <Link href="/">Eazy Recruitz</Link>, All Rights Reserved.</p></div>
                    <ul className="footer-nav pull-right clearfix">
                        <li><Link href="/privacy-policy">Privacy Policy</Link></li>
                        <li><Link href="/terms-and-conditions">Terms & Conditions</Link></li>
                       
                    </ul>
                </div>
            </div>
        </footer>
        </>
    )
}
