import Image from "next/image";
import Layout from "@/components/layout/Layout";
// import Clients from "@/components/sections/home3/Clients";

export default function ApplyNow_Page() {

    return (
        <Layout headerStyle={3} footerStyle={3} breadcrumbTitle="Apply Now" breadcrumbTitleTwo="Unleash Your Potential With Global Industry Leaders" breadcrumbTitleThree="Job Seekers">
            
            <section className="placejob-section applynow-section">
                <div className="auto-container">
                    <div className="sec-title centred">
                        <span className="top-title">Job Opportunities</span>
                        <h2>Apply Now Your Dream Job</h2>
                        <p>We are committed to connecting top candidates with ideal roles. <br />Fill out the form below and we will be in touch shortly.</p>
                    </div>
                    <div className="row clearfix">
                        <div className="col-lg-6 col-md-12 col-sm-12 form-column">
                            <div className="form-inner">
                                <div className="title-inner">
                                    <figure className="icon-box"><Image src="/assets/images/icons/icon-64.png" alt="Image" width={58} height={58} priority /></figure>
                                    <h2>Basic Infomation</h2>
                                    <p>Please fill out your contact person details here.</p>
                                </div>
                                <form action="/place-job" method="post" className="job-form information-form">
                                    <div className="row clearfix">
                                        <div className="col-lg-6 col-md-6 col-sm-12 form-group">
                                            <input type="text" name="fname" placeholder="First Name*" required />
                                        </div>
                                        <div className="col-lg-6 col-md-6 col-sm-12 form-group">
                                            <input type="text" name="lname" placeholder="Last Name*" required />
                                        </div>
                                        <div className="col-lg-6 col-md-6 col-sm-12 form-group">
                                            <input type="email" name="email" placeholder="Email*" required />
                                        </div>
                                        <div className="col-lg-6 col-md-6 col-sm-12 form-group">
                                            <input type="text" name="phone" placeholder="Phone" required />
                                        </div>
                                        <div className="col-lg-12 col-md-12 col-sm-12 form-group">
                                            <input type="text" name="address" placeholder="Address (eg: No,Street,City,State,Zip)" required />
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>
                        <div className="col-lg-6 col-md-12 col-sm-12 form-column">
                            <div className="form-inner">
                                <div className="title-inner">
                                    <figure className="icon-box"><Image src="/assets/images/icons/icon-65.png" alt="Image" width={60} height={58} priority /></figure>
                                    <h2>Qualification</h2>
                                    <p>Please fill out your qualification details here.</p>
                                </div>
                                <form action="/place-job" method="post" className="job-form pualification-form">
                                    <div className="row clearfix">
                                        <div className="col-lg-6 col-md-6 col-sm-12 form-group">
                                            <input type="text" name="name" placeholder="Education" required />
                                        </div>
                                        <div className="col-lg-6 col-md-6 col-sm-12 form-group">
                                            <div className="select-box">
                                                <select className="wide">
                                                <option data-display="Skills">Skills</option>
                                                <option value="1">ATX Group</option>
                                                <option value="2">Ajax Company</option>
                                                <option value="3">Jhon Group</option>
                                                <option value="4">Nike Japan</option>
                                                </select>
                                            </div>
                                        </div>
                                        <div className="col-lg-6 col-md-6 col-sm-12 form-group">
                                            <input type="text" name="experience" placeholder="Total Experience" required />
                                        </div>
                                        <div className="col-lg-6 col-md-6 col-sm-12 form-group">
                                            <input type="text" name="pualities" placeholder="Personal Qualities" required />
                                        </div>
                                        <div className="col-lg-12 col-md-12 col-sm-12 form-group">
                                            <i className="flaticon-cloud-computing"></i>
                                            <input type="text" name="upload_file" placeholder="Upload Resume ( DOC or PDF Files only, Upto 1 MB )" required />
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>
                        <div className="col-lg-12 col-md-12 col-sm-12 form-column">
                            <form action="/index" method="post" className="apply-form">
                                <div className="row clearfix">
                                    <div className="col-lg-6 col-md-6 col-sm-12 form-group">
                                        <input type="text" name="job_number" placeholder="Job Number*" required />
                                    </div>
                                    <div className="col-lg-6 col-md-6 col-sm-12 form-group">
                                        <div className="select-box">
                                            <select className="wide">
                                            <option data-display="Select Desired Work Status">Select Desired Work Status</option>
                                            <option value="1">ATX Group</option>
                                            <option value="2">Ajax Company</option>
                                            <option value="3">Jhon Group</option>
                                            <option value="4">Nike Japan</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div className="col-lg-12 col-md-12 col-sm-12 form-group">
                                        <textarea name="message" placeholder="Additional Information ..."></textarea>
                                    </div>
                                    <div className="col-lg-12 col-md-12 col-sm-12 form-group message-btn">
                                        <button type="submit" className="theme-btn-one">Apply for Job</button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            {/* <Clients/> */}

        </Layout>
    )
}
