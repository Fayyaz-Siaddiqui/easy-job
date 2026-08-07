
import Image from "next/image";
import Link from "next/link";
import Layout from "@/components/layout/Layout";
import Solution from "@/components/sections/innersection/Solution";
import Advantage from "@/components/sections/innersection/Advantages";
import Pricing from "@/components/sections/innersection/Pricing";

export default function Overview_Page_Two() {

    return (
        <Layout headerStyle={1} footerStyle={4} breadcrumbTitle="Overview" breadcrumbTitleTwo="Our Team Moves Faster, Keeping you Current on What's Hot" breadcrumbTitleThree="Job Seekers">
            
            <Solution/>

            <section className="growth-style-two bg-color-2">
                <div className="image-column" style={{ backgroundImage: "url(/assets/images/background/growth-bg.jpg)" }}></div>
                <div className="auto-container">
                    <div className="row align-items-center clearfix">
                        <div className="col-lg-6 col-md-12 col-sm-12 content-column">
                            <div id="content_block_1">
                                <div className="content-box">
                                    <div className="sec-title">
                                        <span className="top-title">Time to grow</span>
                                        <h2>Let Us Look For You</h2>
                                    </div>
                                    <div className="inner-box">
                                        <div className="text">
                                            <p>To take a trivial example which of ever undertakes laborious physical exercise except to obtain some advantage from but who has any right to find fault with a man who chooses.</p>
                                            <p>Ever undertakes laborious physical exercise except to obtain some advantage from but who has any right to find fault.</p>
                                        </div>
                                        <ul className="list clearfix">
                                            <li>
                                                <figure className="icon-box"><Image src="/assets/images/icons/icon-66.png" alt="Image" width={65} height={65} priority /></figure>
                                                <h3>Understand Your Needs</h3>
                                            </li>
                                            <li>
                                                <figure className="icon-box"><Image src="/assets/images/icons/icon-67.png" alt="Image" width={65} height={65} priority /></figure>
                                                <h3>Find the Perfect Candidate</h3>
                                            </li>
                                        </ul>
                                        <div className="link"><Link href="/overview_two"><i className="flaticon-right-arrow"></i>Job Opportunities</Link></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6 col-md-12 col-sm-12 inner-column">
                            <div className="text">
                                <h2>There is a way to do it better…find</h2>
                                <p>It is a long established fact that a reader will distractedby the readable ...</p>
                                <Link href="/overview_two" className="theme-btn-two">Apply Now</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Advantage/>
            <Pricing/>

        </Layout>
    )
}
