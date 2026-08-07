"use client";
import CustomSelect from "@/components/elements/CustomSelect";
import Image from "next/image";
import Link from "next/link";
import Layout from "@/components/layout/Layout";
import ServiceTab from "@/components/sections/innersection/ServiceTab";
import ServiceCarousel from "@/components/sections/innersection/ServiceCarousel";

export default function Service_Details_One() {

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
        <Layout headerStyle={3} footerStyle={3} breadcrumbTitle="Temporary Staffing" breadcrumbTitleTwo="Our Team Moves Faster, Keeping you Current on What's Hot" breadcrumbTitleThree="Solutions">
            
            <section className="service-details">
                <div className="auto-container">
                    <div className="row clearfix">
                        <div className="col-lg-8 col-md-12 col-sm-12 content-side">
                            <div className="service-details-content">
                                <div className="content-one">
                                    <div className="sec-title">
                                        <span className="top-title">temporary Staffing</span>
                                        <h2>Understanding Your HR Needs Better</h2>
                                    </div>
                                    <figure className="image-box"><Image src="/assets/images/service/details-1.jpg" alt="Image" width={770} height={500} priority /></figure>
                                    <div className="text">
                                        <p>So blinded by desire, that they cannot foresee the pain and trouble that are bound to ensue; and equaly blame belongs to those who fail in their duty through weakness of will which is the same as saying through shrinking from toil and pain.</p>
                                        <p>On the other hand, we denounce with righteous indignation and dislike men who are so beguiled and demoralized by the charms of pleasure of the moment.</p>
                                    </div>
                                </div>
                                <div className="content-two">
                                    <div className="inner-box clearfix">
                                        <div className="single-column">
                                            <div className="content-box">
                                                <h5>01</h5>
                                                <h3>Administration Roles</h3>
                                                <div className="link"><Link href="/temprory-staffing"><i className="flaticon-right-arrow"></i></Link></div>
                                                <div className="icon-box"><i className="flaticon-businessman-1"></i></div>
                                            </div>
                                            <div className="overlay-box">
                                                <div className="icon-box"><i className="flaticon-businessman-1"></i></div>
                                                <h5>Roles</h5>
                                                <ul className="list clearfix">
                                                    <li> Office Coordinator</li>
                                                    <li> Receptionist</li>
                                                    <li> Facilities</li>
                                                    <li> Data Entry</li>
                                                </ul>
                                                <div className="link"><Link href="/temprory-staffing"><i className="flaticon-right-arrow"></i>More Details</Link></div>
                                            </div>
                                        </div>
                                        <div className="single-column">
                                            <div className="content-box">
                                                <h5>02</h5>
                                                <h3>Human Resources Roles</h3>
                                                <div className="link"><Link href="/temprory-staffing"><i className="flaticon-right-arrow"></i></Link></div>
                                                <div className="icon-box"><i className="flaticon-human-resources"></i></div>
                                            </div>
                                            <div className="overlay-box">
                                                <div className="icon-box"><i className="flaticon-human-resources"></i></div>
                                                <h5>Roles</h5>
                                                <ul className="list clearfix">
                                                    <li> Office Coordinator</li>
                                                    <li> Receptionist</li>
                                                    <li> Facilities</li>
                                                    <li> Data Entry</li>
                                                </ul>
                                                <div className="link"><Link href="/temprory-staffing"><i className="flaticon-right-arrow"></i>More Details</Link></div>
                                            </div>
                                        </div>
                                        <div className="single-column">
                                            <div className="content-box">
                                                <h5>03</h5>
                                                <h3>Customer Suport Roles</h3>
                                                <div className="link"><Link href="/temprory-staffing"><i className="flaticon-right-arrow"></i></Link></div>
                                                <div className="icon-box"><i className="flaticon-customer-service"></i></div>
                                            </div>
                                            <div className="overlay-box">
                                                <div className="icon-box"><i className="flaticon-customer-service"></i></div>
                                                <h5>Roles</h5>
                                                <ul className="list clearfix">
                                                    <li> Office Coordinator</li>
                                                    <li> Receptionist</li>
                                                    <li> Facilities</li>
                                                    <li> Data Entry</li>
                                                </ul>
                                                <div className="link"><Link href="/temprory-staffing"><i className="flaticon-right-arrow"></i>More Details</Link></div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="content-three">
                                    <div className="upper-box">
                                        <h3>Finding You The Leaders Of Tomorrow</h3>
                                        <p>Trouble that are bound to ensue; and equaly blame belongs those who fail in their duty through weakness of will which is the same as saying through shrinking from toil and pain.</p>
                                    </div>
                                    <ServiceTab/>
                                </div>
                                <div className="content-four">
                                    <div className="upper-box">
                                        <h3>Service Advantages</h3>
                                        <p>Trouble that are bound to ensue; and equaly blame belongs those who fail in their duty through weakness of will which is the same as saying through shrinking from toil and pain.</p>
                                    </div>
                                    <div className="inner-box">
                                        <div className="row clearfix">
                                            <div className="col-lg-6 col-md-6 col-sm-12 column">
                                                <ul className="list-item clearfix">
                                                    <li>
                                                        <div className="icon-box"><i className="flaticon-short-tie"></i></div>
                                                        <h5>Qualified Candidates</h5>
                                                        <div className="more-content">
                                                            <div className="menu-icon"><i className="flaticon-menu"></i><i className="flaticon-menu"></i></div>
                                                            <div className="text">
                                                                <p>Beguiled and demoralized by the charms of pleasure of the moment.</p>
                                                            </div>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className="icon-box"><i className="flaticon-money-bag"></i></div>
                                                        <h5>Save Your Money</h5>
                                                        <div className="more-content">
                                                            <div className="menu-icon"><i className="flaticon-menu"></i><i className="flaticon-menu"></i></div>
                                                            <div className="text">
                                                                <p>Beguiled and demoralized by the charms of pleasure of the moment.</p>
                                                            </div>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className="icon-box"><i className="flaticon-google-maps"></i></div>
                                                        <h5>Broad Network</h5>
                                                        <div className="more-content">
                                                            <div className="menu-icon"><i className="flaticon-menu"></i><i className="flaticon-menu"></i></div>
                                                            <div className="text">
                                                                <p>Beguiled and demoralized by the charms of pleasure of the moment.</p>
                                                            </div>
                                                        </div>
                                                    </li>
                                                </ul>
                                            </div>
                                            <div className="col-lg-6 col-md-6 col-sm-12 column">
                                                <ul className="list-item clearfix">
                                                    <li>
                                                        <div className="icon-box"><i className="flaticon-hourglass"></i></div>
                                                        <h5>Save Your Time</h5>
                                                        <div className="more-content">
                                                            <div className="menu-icon"><i className="flaticon-menu"></i><i className="flaticon-menu"></i></div>
                                                            <div className="text">
                                                                <p>Beguiled and demoralized by the charms of pleasure of the moment.</p>
                                                            </div>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className="icon-box"><i className="flaticon-lightbulb"></i></div>
                                                        <h5>Increase Flexibility</h5>
                                                        <div className="more-content">
                                                            <div className="menu-icon"><i className="flaticon-menu"></i><i className="flaticon-menu"></i></div>
                                                            <div className="text">
                                                                <p>Beguiled and demoralized by the charms of pleasure of the moment.</p>
                                                            </div>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className="icon-box"><i className="flaticon-google-maps"></i></div>
                                                        <h5>Improve Productivity</h5>
                                                        <div className="more-content">
                                                            <div className="menu-icon"><i className="flaticon-menu"></i><i className="flaticon-menu"></i></div>
                                                            <div className="text">
                                                                <p>Beguiled and demoralized by the charms of pleasure of the moment.</p>
                                                            </div>
                                                        </div>
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="content-five">
                                    <div className="upper-box">
                                        <h3>Our Latest Projects</h3>
                                    </div>
                                    <ServiceCarousel/>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-12 col-sm-12 sidebar-side">
                            <div className="service-sidebar">
                                <div className="sidebar-widget categories-widget">
                                    <ul className="categories-list clearfix">
                                        <li><Link href="/temprory-staffing" className="active">Temprory Staffing</Link></li>
                                        <li><Link href="/direct-hire">Direct Hire</Link></li>
                                        <li><Link href="/contract-hire">Contract to Hire</Link></li>
                                        <li><Link href="/payrolling">Payrolling</Link></li>
                                        <li><Link href="/training">Training</Link></li>
                                        <li><Link href="/executive-search">Executive Search</Link></li>
                                    </ul>
                                </div>
                                <div className="sidebar-widget recruitment-widget">
                                    <div className="widget-content">
                                        <div className="text">
                                            <div className="pattern-layer" style={{ backgroundImage: "url(/assets/images/shape/pattern-43.png)" }}></div>
                                            <figure className="image-box"><Image src="/assets/images/resource/men-1.png" alt="Image" width={274} height={181} priority /></figure>
                                            <h3>Recruitment Solutions for All Industries...</h3>
                                        </div>
                                        <div className="link">
                                            <Link href="/"><i className="flaticon-right-arrow"></i>Place a Job Order</Link>
                                        </div>
                                    </div>
                                </div>
                                <div className="sidebar-widget subscribe-widget">
                                    <h3>Reach Out</h3>
                                    <form action="/" method="post" className="subscribe-form">
                                        <div className="form-group">
                                            <label>Your Name</label>
                                            <input type="text" name="name" placeholder="Mr/Mrs.xxxxx" required />
                                        </div>
                                        <div className="form-group">
                                            <label>Email Address</label>
                                            <input type="email" name="name" placeholder="example@domain.com" required />
                                        </div>
                                        <div className="form-group">
                                            <label>Interested In</label>
                                            <div className="select-box">
                                                <CustomSelect
                                                    options={options}
                                                    placeholder="Hiring Employees"
                                                    onChange={handleSelectChange}
                                                />
                                            </div>
                                        </div>
                                        <div className="form-group message-btn">
                                            <button type="submit" className="theme-btn-one">Send Your Interest</button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

        </Layout>
    )
}
