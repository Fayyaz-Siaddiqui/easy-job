"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Tilt from "../../elements/Tilt";

export default function Welcome() {
  const [activeTab, setActiveTab] = useState("employers");

  return (
    <section className="welcome-section">
      <div className="auto-container">
        <div className="sec-title centred">
          <span className="top-title">Welcome to Eazy Recruitz</span>
          <h2>Modern Day Staffing Agency</h2>
          <p>
            Long established fact that a reader will be distracted by the <br />
            readable content of a page.
          </p>
        </div>

        <div className="row clearfix">
          {/* Left Image */}
          <div className="col-lg-6 col-md-12 col-sm-12 image-column">
            <Tilt>
              <figure className="image-box">
                <Image
                  src="/assets/images/resource/welcome-1.png"
                  alt="Welcome Image"
                  width={570}
                  height={504}
                  priority
                />
              </figure>
            </Tilt>
          </div>

          {/* Right Content */}
          <div className="col-lg-6 col-md-12 col-sm-12 content-column">
            <div id="content_block_1">
                <div className="content-box">
                    <div className="tabs-box">
                        {/* Tabs Header */}
                        <div className="tab-btn-box">
                        <ul className="tab-btns tab-buttons clearfix">
                            <li
                            className={`tab-btn ${
                                activeTab === "employers" ? "active-btn" : ""
                            }`}
                            onClick={() => setActiveTab("employers")}
                            >
                            <i className="employ-icon flaticon-businessman"></i>
                            <h5>For Employers</h5>
                            <i className="arrow-icon flaticon-up-arrow-2"></i>
                            </li>

                            <li
                            className={`tab-btn ${
                                activeTab === "employees" ? "active-btn" : ""
                            }`}
                            onClick={() => setActiveTab("employees")}
                            >
                            <i className="employ-icon flaticon-employer"></i>
                            <h5>For Employees</h5>
                            <i className="arrow-icon flaticon-up-arrow-2"></i>
                            </li>
                        </ul>
                        </div>

                        {/* Tabs Content */}
                        <div className="tabs-content">
                        {activeTab === "employers" && (
                            <div className="tab active-tab">
                            <div className="inner-box">
                                <h5>Find the Employees</h5>
                                <h2>Hire Your Next Candidate On Eazy Recruitz</h2>
                                <p>
                                To take a trivial example which of us ever undertakes
                                laborious physical exercise except to obtain some
                                advantage from it but who has any right to find fault
                                with a man who chooses.
                                </p>
                                <ul className="list clearfix">
                                <li>
                                    <figure className="icon-box">
                                    <Image
                                        src="/assets/images/icons/icon-1.png"
                                        alt="icon"
                                        width={65}
                                        height={65}
                                        priority
                                    />
                                    </figure>
                                    <h4>Understand Your Needs</h4>
                                </li>
                                <li>
                                    <figure className="icon-box">
                                    <Image
                                        src="/assets/images/icons/icon-2.png"
                                        alt="icon"
                                        width={65}
                                        height={65}
                                        priority
                                    />
                                    </figure>
                                    <h4>Find the Perfect Candidate</h4>
                                </li>
                                </ul>
                                <div className="link">
                                <Link href="/">
                                    <i className="flaticon-right-arrow"></i>Your
                                    Required Talent
                                </Link>
                                </div>
                            </div>
                            </div>
                        )}

                        {activeTab === "employees" && (
                            <div className="tab active-tab">
                            <div className="inner-box">
                                <h5>Find Your Right Place</h5>
                                <h2>Explore Your Career Path With Eazy Recruitz</h2>
                                <p>
                                Explain to you how all this mistaken idea of
                                denouncing pleasure and praising pain was born and we
                                will give you a complete account of the system, and
                                expound the actual teachings.
                                </p>
                                <ul className="list clearfix">
                                <li>
                                    <figure className="icon-box">
                                    <Image
                                        src="/assets/images/icons/icon-71.png"
                                        alt="icon"
                                        width={65}
                                        height={65}
                                        priority
                                    />
                                    </figure>
                                    <h4>Executive Opportunities</h4>
                                </li>
                                <li>
                                    <figure className="icon-box">
                                    <Image
                                        src="/assets/images/icons/icon-72.png"
                                        alt="icon"
                                        width={65}
                                        height={65}
                                        priority
                                    />
                                    </figure>
                                    <h4>Non Executive Opportunities</h4>
                                </li>
                                </ul>
                                <div className="link">
                                <Link href="/">
                                    <i className="flaticon-right-arrow"></i>Your
                                    Required Talent
                                </Link>
                                </div>
                            </div>
                            </div>
                        )}
                        </div>
                    </div>
                </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
