"use client";
import CustomSelect from "@/components/elements/CustomSelect";
import Image from "next/image";

export default function JobPlace() {

    const options = [
        { value: "0", label: "ATX Group" },
        { value: "1", label: "Ajax Company" },
        { value: "2", label: "Jhon Group" },
        { value: "3", label: "Nike Japan" },
    ];

    const optionsTwo = [
        { value: "0", label: "ATX Group 2" },
        { value: "1", label: "Ajax Company 2" },
        { value: "2", label: "Jhon Group 2" },
        { value: "3", label: "Nike Japan 2" },
    ];

    const optionsThree = [
        { value: "0", label: "ATX Group 3" },
        { value: "1", label: "Ajax Company 3" },
        { value: "2", label: "Jhon Group 3" },
        { value: "3", label: "Nike Japan 3" },
    ];

    const optionsFour = [
        { value: "0", label: "ATX Group 4" },
        { value: "1", label: "Ajax Company 4" },
        { value: "2", label: "Jhon Group 4" },
        { value: "3", label: "Nike Japan 4" },
    ];

    const handleSelectChange = (value: string) => {
        console.log("Selected value:", value);
    };

    return (

        <section className="placejob-section">
            <div className="auto-container">
                <div className="sec-title centred">
                    <span className="top-title">Request Needed Talent</span>
                    <h2>Tell Us About Your Hiring Needs</h2>
                    <p>We are dedicated to fulfilling your exact hiring requirements. <br />Fill out the form below and our recruitment team will get in touch shortly.</p>
                </div>
                <div className="row clearfix">
                    <div className="col-lg-6 col-md-12 col-sm-12 form-column">
                        <div className="form-inner">
                            <div className="title-inner">
                                <figure className="icon-box"><Image src="/assets/images/icons/icon-58.png" alt="Image" width={60} height={58} priority /></figure>
                                <h2>Company Details</h2>
                                <p>Please fill out your company details here.</p>
                            </div>
                            <form action="/place-job" method="post" className="job-form">
                                <div className="row clearfix">
                                    <div className="col-lg-6 col-md-6 col-sm-12 form-group">
                                        <input type="text" name="name" placeholder="Company Name*" required />
                                    </div>
                                    <div className="col-lg-6 col-md-6 col-sm-12 form-group">
                                        <input type="text" name="website" placeholder="Website" required />
                                    </div>
                                    <div className="col-lg-6 col-md-6 col-sm-12 form-group">
                                        <div className="select-box">
                                            <CustomSelect
                                                options={options}
                                                placeholder="Hiring Employees"
                                                onChange={handleSelectChange}
                                            />
                                        </div>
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
                                <figure className="icon-box"><Image src="/assets/images/icons/icon-59.png" alt="Image" width={58} height={58} priority /></figure>
                                <h2>Contact Person</h2>
                                <p>Please fill out your contact person details here.</p>
                            </div>
                            <form action="/place-job" method="post" className="job-form">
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
                                        <input type="text" name="address" placeholder="https://www.facebook.com/person.xxxx " required />
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                    <div className="col-lg-12 col-md-12 col-sm-12 form-column">
                        <div className="form-inner mr-0">
                            <div className="title-inner">
                                <figure className="icon-box"><Image src="/assets/images/icons/icon-60.png" alt="Image" width={58} height={58} priority /></figure>
                                <h2>Request Talent</h2>
                                <p>Here you can leave your job details & Submit your job post.</p>
                            </div>
                            <form action="/place-job" method="post" className="job-form">
                                <div className="row clearfix">
                                    <div className="col-lg-4 col-md-6 col-sm-12 column">
                                        <div className="form-group">
                                            <div className="select-box">
                                                <CustomSelect
                                                options={optionsTwo}
                                                placeholder="Specialisation"
                                                onChange={handleSelectChange}
                                            />
                                            </div>
                                        </div>
                                        <div className="form-group">
                                            <input type="text" name="location" placeholder="Job Location" required />
                                        </div>
                                        <div className="form-group">
                                            <input type="text" name="rate" placeholder="Pay Rate Range" required />
                                        </div>
                                    </div>
                                    <div className="col-lg-4 col-md-6 col-sm-12 column">
                                        <div className="form-group">
                                            <input type="text" name="position" placeholder="Position hiring for" required />
                                        </div>
                                        <div className="form-group">
                                            <div className="select-box">
                                                <CustomSelect
                                                options={optionsThree}
                                                placeholder="Preferred Pronoun"
                                                onChange={handleSelectChange}
                                            />
                                            </div>
                                        </div>
                                        <div className="form-group">
                                            <div className="select-box">
                                                <CustomSelect
                                                options={optionsFour}
                                                placeholder="Number of Openings"
                                                onChange={handleSelectChange}
                                            />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-lg-4 col-md-6 col-sm-12 column">
                                        <div className="form-group">
                                            <textarea name="message" placeholder="Job Description"></textarea>
                                        </div>
                                        <div className="form-group">
                                            <button type="submit" className="theme-btn-one">Post Your Order</button>
                                        </div>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>

    )
}
