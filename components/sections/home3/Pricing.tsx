"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Pricing() {

  const [activeTab, setActiveTab] = useState("pricing");

  return (
    <>
        <section className="pricing-section">
            <div className="auto-container">
                <div className="sec-title">
                    <span className="top-title">Our Pricing & Plans</span>
                    <h2>Impressive Pricing & Plans</h2>
                </div>
                <div className="tabs-box">
                    <div className="tab-btn-box">
                        <ul className="tab-btns tab-buttons clearfix">
                            <li
                            className={`tab-btn ${
                                activeTab === "pricing" ? "active-btn" : ""
                            }`}
                            onClick={() => setActiveTab("pricing")}
                            >Standard</li>

                            <li
                            className={`tab-btn ${
                                activeTab === "pricing2" ? "active-btn" : ""
                            }`}
                            onClick={() => setActiveTab("pricing2")}
                            >Premium</li>
                        </ul>
                    </div>
                    <div className="tabs-content">
                        {activeTab === "pricing" && (
                        <div className="tab active-tab">
                            <div className="row clearfix">
                                <div className="col-lg-4 col-md-6 col-sm-12 pricing-block">
                                    <div className="pricing-block-two">
                                        <div className="inner-box">
                                            <div className="pricing-header centred">
                                                <figure className="icon-box"><Image src="/assets/images/icons/icon-35.png" alt="Image" width={70} height={70} priority /></figure>
                                                <h3>Temprory</h3>
                                                <span className="text">Salary Level upto $50k</span>
                                            </div>
                                            <ul className="list clearfix">
                                                <li>Candidate Sourcing</li>
                                                <li>Resume Management</li>
                                                <li>Candidate Tracking</li>
                                                <li>Integrations</li>
                                            </ul>
                                            <h2><span className="symble">$</span>5.5k <span className="text">/ Role / Monthly</span></h2>
                                            <Link href="/">Get Started</Link>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-4 col-md-6 col-sm-12 pricing-block">
                                    <div className="pricing-block-two">
                                        <div className="inner-box">
                                            <div className="pricing-header centred">
                                                <figure className="icon-box"><Image src="/assets/images/icons/icon-36.png" alt="Image" width={70} height={70} priority /></figure>
                                                <h3>Contract</h3>
                                                <span className="text">Salary Level upto $50k</span>
                                            </div>
                                            <ul className="list clearfix">
                                                <li>Candidate Matching</li>
                                                <li>Security Control</li>
                                                <li>Portal Management</li>
                                                <li>Assessments</li>
                                            </ul>
                                            <h2><span className="symble">$</span>6.5k <span className="text">/ Role / Monthly</span></h2>
                                            <Link href="/">Get Started</Link>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-4 col-md-6 col-sm-12 pricing-block">
                                    <div className="pricing-block-two">
                                        <div className="inner-box">
                                            <div className="pricing-header centred">
                                                <figure className="icon-box"><Image src="/assets/images/icons/icon-37.png" alt="Image" width={70} height={70} priority /></figure>
                                                <h3>Direct</h3>
                                                <span className="text">Salary Level upto $50k</span>
                                            </div>
                                            <ul className="list clearfix">
                                                <li>Candidate Sourcing</li>
                                                <li>Resume Management</li>
                                                <li>Candidate Tracking</li>
                                                <li>Integrations</li>
                                            </ul>
                                            <h2><span className="symble">$</span>8.5k <span className="text">/ Role / Monthly</span></h2>
                                            <Link href="/">Get Started</Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === "pricing2" && (
                        <div className="tab active-tab">
                            <div className="row clearfix">
                                <div className="col-lg-4 col-md-6 col-sm-12 pricing-block">
                                    <div className="pricing-block-two">
                                        <div className="inner-box">
                                            <div className="pricing-header centred">
                                                <figure className="icon-box"><Image src="/assets/images/icons/icon-35.png" alt="Image" width={70} height={70} priority /></figure>
                                                <h3>Temprory</h3>
                                                <span className="text">Salary Level upto $100k</span>
                                            </div>
                                            <ul className="list clearfix">
                                                <li>Candidate Sourcing</li>
                                                <li>Resume Management</li>
                                                <li>Candidate Tracking</li>
                                                <li>Integrations</li>
                                            </ul>
                                            <h2><span className="symble">$</span>9.5k <span className="text">/ Role / Monthly</span></h2>
                                            <Link href="/">Get Started</Link>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-4 col-md-6 col-sm-12 pricing-block">
                                    <div className="pricing-block-two">
                                        <div className="inner-box">
                                            <div className="pricing-header centred">
                                                <figure className="icon-box"><Image src="/assets/images/icons/icon-37.png" alt="Image" width={70} height={70} priority /></figure>
                                                <h3>Direct</h3>
                                                <span className="text">Salary Level upto $100k</span>
                                            </div>
                                            <ul className="list clearfix">
                                                <li>Candidate Sourcing</li>
                                                <li>Resume Management</li>
                                                <li>Candidate Tracking</li>
                                                <li>Integrations</li>
                                            </ul>
                                            <h2><span className="symble">$</span>25k <span className="text">/ Role / Monthly</span></h2>
                                            <Link href="/">Get Started</Link>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-4 col-md-6 col-sm-12 pricing-block">
                                    <div className="pricing-block-two">
                                        <div className="inner-box">
                                            <div className="pricing-header centred">
                                                <figure className="icon-box"><Image src="/assets/images/icons/icon-36.png" alt="Image" width={70} height={70} priority /></figure>
                                                <h3>Contract</h3>
                                                <span className="text">Salary Level upto $100k</span>
                                            </div>
                                            <ul className="list clearfix">
                                                <li>Candidate Matching</li>
                                                <li>Security Control</li>
                                                <li>Portal Management</li>
                                                <li>Assessments</li>
                                            </ul>
                                            <h2><span className="symble">$</span>15k <span className="text">/ Role / Monthly</span></h2>
                                            <Link href="/">Get Started</Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                    </div>
                </div>
            </div>
        </section>
    </>
  )
}
