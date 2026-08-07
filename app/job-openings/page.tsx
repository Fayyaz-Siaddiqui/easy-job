"use client";
import CustomSelect from "@/components/elements/CustomSelect";
import Contact from "@/components/sections/innersection/Contact";
import Image from "next/image";
import Link from "next/link";
import Layout from "@/components/layout/Layout";


export default function JobOpening_Page() {

    const options = [
        { value: "0", label: "ATX Group" },
        { value: "1", label: "Ajax Company" },
        { value: "2", label: "Jhon Group" },
        { value: "3", label: "Nike Japan" },
    ];

    const handleSelectChange = (value: string) => {
        console.log("Selected value:", value);
    };

    return (
        <Layout headerStyle={3} footerStyle={3} breadcrumbTitle="Job Openings" breadcrumbTitleTwo="Explore Active Positions & Elevate Your Career Today" breadcrumbTitleThree="Job Seekers">
            
           
            <section className="findjob-section">
                <div className="auto-container">
                    <div className="sec-title centred">
                        <span className="top-title">GET THE JOB YOU DESERVE</span>
                        <h2>Find Your Job You Deserve It</h2>
                        <p>Explore curated career opportunities matching your specialized skills and professional goals.</p>
                    </div>
                    <div className="search-inner">
                        <form action="/job-openings" method="post" className="search-form">
                            <div className="row clearfix">
                                <div className="col-lg-4 col-md-12 col-sm-12 column">
                                    <div className="form-group">
                                        <i className="flaticon-search"></i>
                                        <input type="search" name="search-field" placeholder="Keyword (Title or Company)" required />
                                    </div>
                                </div>
                                <div className="col-lg-4 col-md-12 col-sm-12 column">
                                    <div className="form-group">
                                        <i className="flaticon-place"></i>
                                        <input type="search" name="search-field" placeholder="Location (City or State)" required />
                                    </div>
                                </div>
                                <div className="col-lg-4 col-md-12 col-sm-12 column">
                                    <div className="form-group">
                                        <i className="flaticon-folder"></i>
                                        <div className="select-box">
                                            <CustomSelect
                                                options={options}
                                                placeholder="Desired Work Status"
                                                onChange={handleSelectChange}
                                            />
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-12 col-md-12 col-sm-12 column">
                                    <div className="form-group message-btn">
                                        <button type="submit" className="theme-btn-one">Search Jobs</button>
                                    </div>
                                </div>
                            </div>
                        </form>
                    </div>
                    <div className="post-jobs">
                        <div className="single-job-post">
                            <div className="job-header clearfix">
                                <ul className="info pull-left">
                                    <li><Link href="/apply-now">Direct Hire</Link></li>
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
                                    <Link href="/apply-now">Apply</Link>
                                </div>
                            </div>
                        </div>
                        <div className="single-job-post">
                            <div className="job-header clearfix">
                                <ul className="info pull-left">
                                    <li><Link href="/job-openings">Contract to Hire</Link></li>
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
                                    <Link href="/apply-now">Apply</Link>
                                </div>
                            </div>
                        </div>
                        <div className="single-job-post">
                            <div className="job-header clearfix">
                                <ul className="info pull-left">
                                    <li><Link href="/apply-now">Contract</Link></li>
                                    <li><i className="flaticon-clock"></i>Posted 1 Day ago</li>
                                </ul>
                                <div className="number pull-right"><p>Job Num: 2020ER</p></div>
                            </div>
                            <div className="job-inner clearfix">
                                <div className="job-title">
                                    <figure className="company-logo"><Image src="/assets/images/resource/logo-3.png" alt="Image" width={50} height={33} priority /></figure>
                                    <h3>Administrative Coordinator</h3>
                                    <p><i className="flaticon-place"></i>Boston, Massachusetts</p>
                                </div>
                                <div className="salary-box">
                                    <span>Salary</span>
                                    <p>$62,000 - $75,000 Per Year</p>
                                </div>
                                <div className="experience-box">
                                    <span>Experience Need</span>
                                    <p>Freshers</p>
                                </div>
                                <div className="apply-btn">
                                    <Link href="/apply-now">Apply</Link>
                                </div>
                            </div>
                        </div>
                        <div className="single-job-post">
                            <div className="job-header clearfix">
                                <ul className="info pull-left">
                                    <li><Link href="/apply-now">Contract to Hire</Link></li>
                                    <li><i className="flaticon-clock"></i>Posted 2 Days ago</li>
                                </ul>
                                <div className="number pull-right"><p>Job Num: 2018ER</p></div>
                            </div>
                            <div className="job-inner clearfix">
                                <div className="job-title">
                                    <figure className="company-logo"><Image src="/assets/images/resource/logo-4.png" alt="Image" width={50} height={29} priority /></figure>
                                    <h3>Talent Acquisition Specialist</h3>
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
                                    <Link href="/apply-now">Apply</Link>
                                </div>
                            </div>
                        </div>
                        <div className="single-job-post">
                            <div className="job-header clearfix">
                                <ul className="info pull-left">
                                    <li><Link href="/apply-now">Direct Hire</Link></li>
                                    <li><i className="flaticon-clock"></i>Posted 2 Hrs ago</li>
                                </ul>
                                <div className="number pull-right"><p>Job Num: 2022ER</p></div>
                            </div>
                            <div className="job-inner clearfix">
                                <div className="job-title">
                                    <figure className="company-logo"><Image src="/assets/images/resource/logo-5.png" alt="Image" width={51} height={34} priority /></figure>
                                    <h3>Human Resources Manager</h3>
                                    <p><i className="flaticon-place"></i>Sunnyvale, California</p>
                                </div>
                                <div className="salary-box">
                                    <span>Salary</span>
                                    <p>$44,000 - $55,000 Per Year </p>
                                </div>
                                <div className="experience-box">
                                    <span>Experience Need</span>
                                    <p>3-5 Yrs</p>
                                </div>
                                <div className="apply-btn">
                                    <Link href="/apply-now">Apply</Link>
                                </div>
                            </div>
                        </div>
                        <div className="single-job-post">
                            <div className="job-header clearfix">
                                <ul className="info pull-left">
                                    <li><Link href="/apply-now">Contract to Hire</Link></li>
                                    <li><i className="flaticon-clock"></i>Posted 5 Hrs ago</li>
                                </ul>
                                <div className="number pull-right"><p>Job Num: 2021ER</p></div>
                            </div>
                            <div className="job-inner clearfix">
                                <div className="job-title">
                                    <figure className="company-logo"><Image src="/assets/images/resource/logo-6.png" alt="Image" width={50} height={29} priority /></figure>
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
                                    <Link href="/apply-now">Apply</Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            
           <section className="hiring-section">
                <div className="image-layer">
                    <figure className="image-1"><Image src="/assets/images/resource/hiring-1.png" alt="Image" width={165} height={175} priority /></figure>
                    <figure className="image-2"><Image src="/assets/images/resource/hiring-2.png" alt="Image" width={165} height={175} priority /></figure>
                </div>
                <div className="outer-container clearfix">
                    <div className="left-column pull-left clearfix">
                        <div className="inner-box pull-right">
                            <div className="icon-box"><i className="flaticon-factory"></i></div>
                            <h2>Industries Hiring</h2>
                            <p>Tailored staffing strategies engineered to fulfill the technical demands of specific commercial sectors.</p>
                            <Link href="/apply-now">Industries</Link>
                        </div>
                    </div>
                    <div className="right-column pull-right clearfix">
                        <div className="inner-box pull-left">
                            <div className="icon-box"><i className="flaticon-working-man"></i></div>
                            <h2>Professions Hiring</h2>
                            <p>Precision sourcing for specialized corporate roles across engineering, management, and technology.</p>
                            <Link href="/apply-now">Professions</Link>
                        </div>
                    </div>
                </div>
            </section>

            <Contact/>
            

        </Layout>
    )
}
