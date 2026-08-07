
import Image from "next/image";
import Link from "next/link";
import Layout from "@/components/layout/Layout";


export default function JobDetails_Page() {

    return (
        <Layout headerStyle={3} footerStyle={3} breadcrumbTitle="Job Details" breadcrumbTitleTwo="Our Team Moves Faster, Keeping you Current on What's Hot" breadcrumbTitleThree="Job Seekers">
            
            <section className="job-details">
                <div className="auto-container">
                    <div className="row clearfix">
                        <div className="col-lg-8 col-md-12 col-sm-12 content-side">
                            <div className="job-details-content">
                                <div className="upper-box">
                                    <div className="inner-box">
                                        <figure className="company-logo"><Image src="/assets/images/resource/logo-7.png" alt="Image" width={80} height={54} priority /></figure>
                                        <div className="inner">
                                            <span>Direct Hire</span>
                                            <h3>Human Resources Manager</h3>
                                            <p><i className="flaticon-place"></i>Sunnyvale, California</p>
                                        </div>
                                        <ul className="info clearfix">
                                            <li>
                                                <span>Save this job</span>
                                                <Link href="/job-details"><i className="flaticon-bookmark"></i></Link>
                                            </li>
                                            <li>
                                                <span>Upload File</span>
                                                <Link href="/job-details"><i className="flaticon-cloud-computing"></i></Link>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                                <div className="text">
                                    <h2>Job Description</h2>
                                    <p>To take a trivial example, which of us ever undertake laborious physical exercise except to obtain some advantage from it? But who has any right to find fault with a man who chooses to enjoy a pleasure that has no annoying consequences.</p>
                                    <p>Exercise except to obtain some advantage from it? But who has any right to find fault with a man who chooses to enjoy a pleasure that has no annoying consequences.</p>
                                    <h3>Responsibilities</h3>
                                    <ul className="list clearfix">
                                        <li>Our power of choice is untrammelled and when nothing prevents.</li>
                                        <li>Frequently occur that pleasures have to be repudiated and annoyances accepted.</li>
                                        <li>The wise man therefore always holds in these matters.</li>
                                        <li>Rejects pleasures to secure other greater pleasures, or else he endures.</li>
                                    </ul>
                                    <h3>Requirements</h3>
                                    <ul className="list clearfix">
                                        <li><span>Age</span>: &nbsp;28+</li>
                                        <li><span>Pronoun</span>: &nbsp;Male / Female</li>
                                        <li><span>Education</span>: &nbsp;Bachelor’s Degree in Related Field</li>
                                        <li><span>Experience</span>: &nbsp;1-3 Yrs of Human Resources Leadership</li>
                                        <li><span>Skills</span>: &nbsp;Something Related this Job</li>
                                    </ul>
                                </div>
                                <div className="social-box">
                                    <ul className="social-links clearfix">
                                        <li><Link href="/job-details"><i className="fab fa-facebook-f"></i>Facebook</Link></li>
                                        <li><Link href="/job-details"><i className="fab fa-twitter"></i>Twitter</Link></li>
                                        <li><Link href="/job-details"><i className="fab fa-google-plus-g"></i>Google +</Link></li>
                                        <li><Link href="/job-details"><i className="fab fa-linkedin-in"></i>Linkedin</Link></li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-12 col-sm-12 sidebar-side">
                            <div className="job-sidebar">
                                <div className="apply-btn"><Link href="/job-details" className="theme-btn-one">Apply for This Job</Link></div>
                                <div className="sidebar-widget job-discription">
                                    <ul className="list">
                                        <li>
                                            <span>Job Number</span>
                                            <p>2022ER</p>
                                        </li>
                                        <li>
                                            <span>Company</span>
                                            <p>Deepsea Shipping Logistics</p>
                                        </li>
                                        <li>
                                            <span>Website</span>
                                            <p><Link href="/job-details">http://www.deepsea.com</Link></p>
                                        </li>
                                        <li>
                                            <span>Salary</span>
                                            <p>$85,000 - $90,000 Per Year </p>
                                        </li>
                                        <li>
                                            <span>Vacancy</span>
                                            <p>05 Vacancies Available</p>
                                        </li>
                                        <li>
                                            <span>Apply on or Before</span>
                                            <p>28th June, 2020</p>
                                        </li>
                                    </ul>
                                </div>
                                <div className="sidebar-widget support-widget">
                                    <div className="widget-content centred">
                                        <div className="pattern-layer">
                                            <div className="pattern-1" style={{ backgroundImage: "url(/assets/images/shape/pattern-44.png)" }}></div>
                                            <div className="pattern-2" style={{ backgroundImage: "url(/assets/images/shape/pattern-45.png)" }}></div>
                                        </div>
                                        <figure className="image-box"><Image src="/assets/images/resource/author-2.png" alt="Image" width={120} height={120} priority /></figure>
                                        <h3>Hal Baldwin</h3>
                                        <span className="designation">Recruiter</span>
                                        <ul className="support-info">
                                            <li>Call: <Link href="tel:8004561234">(800) 456-1234</Link></li>
                                            <li>Mail: <Link href="mailto:baldwin@example.com">baldwin@example.com</Link></li>
                                        </ul>
                                        <ul className="social-links">
                                            <li><Link href="/job-details"><i className="fab fa-facebook-f"></i></Link></li>
                                            <li><Link href="/job-details"><i className="fab fa-twitter"></i></Link></li>
                                            <li><Link href="/job-details"><i className="fab fa-linkedin-in"></i></Link></li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-12 col-md-12 col-sm-12 column">
                            <div className="related-job">
                                <h2>Related Jobs</h2>
                                <div className="single-job-post">
                                    <div className="job-header clearfix">
                                        <ul className="info pull-left">
                                            <li><Link href="/job-openings">Contract to Hire</Link></li>
                                            <li><i className="flaticon-clock"></i>Posted 2 Hrs ago</li>
                                        </ul>
                                        <div className="number pull-right"><p>Job Num: 2022ER</p></div>
                                    </div>
                                    <div className="job-inner clearfix">
                                        <div className="job-title">
                                            <figure className="company-logo"><Image src="/assets/images/resource/logo-1.png" alt="Image" width={51} height={34} priority /></figure>
                                            <h3>Human Resources Manager</h3>
                                            <p><i className="flaticon-place"></i>Sunnyvale, California</p>
                                        </div>
                                        <div className="salary-box">
                                            <span>Salary</span>
                                            <p>$44,000 - $55,000 Per Year</p>
                                        </div>
                                        <div className="experience-box">
                                            <span>Experience Need</span>
                                            <p>1-3 Yrs</p>
                                        </div>
                                        <div className="apply-btn">
                                            <Link href="/job-openings">Apply</Link>
                                        </div>
                                    </div>
                                </div>
                                <div className="single-job-post">
                                    <div className="job-header clearfix">
                                        <ul className="info pull-left">
                                            <li><Link href="/job-openings">Contract</Link></li>
                                            <li><i className="flaticon-clock"></i>Posted 5 Hrs ago</li>
                                        </ul>
                                        <div className="number pull-right"><p>Job Num: 2021ER</p></div>
                                    </div>
                                    <div className="job-inner clearfix">
                                        <div className="job-title">
                                            <figure className="company-logo"><Image src="/assets/images/resource/logo-2.png" alt="Image" width={50} height={29} priority /></figure>
                                            <h3>Software Engineer</h3>
                                            <p><i className="flaticon-place"></i>San Fransisco, California</p>
                                        </div>
                                        <div className="salary-box">
                                            <span>Salary</span>
                                            <p>$85,000 - $90,000 Per Year</p>
                                        </div>
                                        <div className="experience-box">
                                            <span>Experience Need</span>
                                            <p>3-5 Yrs</p>
                                        </div>
                                        <div className="apply-btn">
                                            <Link href="/job-openings">Apply</Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

        </Layout>
    )
}
