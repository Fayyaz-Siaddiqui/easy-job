'use client';

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function ServiceTab() {
  const [activeTab, setActiveTab] = useState("tab-1");

  const handleTabClick = (tabId: string) => {
    setActiveTab(tabId);
  };

  return (
    <div className="tabs-box">
      <div className="row clearfix">
        {/* === TAB BUTTONS === */}
        <div className="col-lg-3 col-md-12 col-sm-12 btn-column">
          <div className="tab-btn-box">
            <ul className="tab-btns tab-buttons clearfix">
              <li
                className={`tab-btn ${activeTab === "tab-1" ? "active-btn" : ""}`}
                onClick={() => handleTabClick("tab-1")}
              >
                <div className="icon-box"><i className="flaticon-checkmark"></i></div>
                <h6>Short Term Hiring</h6>
              </li>

              <li
                className={`tab-btn ${activeTab === "tab-2" ? "active-btn" : ""}`}
                onClick={() => handleTabClick("tab-2")}
              >
                <div className="icon-box"><i className="flaticon-checkmark"></i></div>
                <h6>Last Minute Hiring</h6>
              </li>

              <li
                className={`tab-btn ${activeTab === "tab-3" ? "active-btn" : ""}`}
                onClick={() => handleTabClick("tab-3")}
              >
                <div className="icon-box"><i className="flaticon-checkmark"></i></div>
                <h6>Immediate Hiring</h6>
              </li>
            </ul>
          </div>
        </div>

        {/* === TAB CONTENT === */}
        <div className="col-lg-9 col-md-12 col-sm-12 content-column">
          <div className="tabs-content">

            {/* TAB 1 */}
            <div className={`tab ${activeTab === "tab-1" ? "active-tab" : ""}`}>
              <div className="inner-box">
                <figure className="image-box">
                  <Image
                    src="/assets/images/service/details-2.jpg"
                    alt="Short Term Hiring"
                    width={570}
                    height={550}
                    priority
                  />
                </figure>
                <div className="text">
                  <h3>Short Term Hiring</h3>
                  <p>
                    Many variations of passages of Lorem Ipsum are available,
                    but the majority have suffered alterations in some form.
                  </p>
                  <Link href="/temprory-staffing">
                    <i className="flaticon-right-arrow"></i> More Details
                  </Link>
                </div>
              </div>
            </div>

            {/* TAB 2 */}
            <div className={`tab ${activeTab === "tab-2" ? "active-tab" : ""}`}>
              <div className="inner-box">
                <figure className="image-box">
                  <Image
                    src="/assets/images/service/details-2.jpg"
                    alt="Last Minute Hiring"
                    width={570}
                    height={550}
                    priority
                  />
                </figure>
                <div className="text">
                  <h3>Last Minute Hiring</h3>
                  <p>
                    Many variations of passages of Lorem Ipsum are available,
                    but the majority have suffered alterations in some form.
                  </p>
                  <Link href="/temprory-staffing">
                    <i className="flaticon-right-arrow"></i> More Details
                  </Link>
                </div>
              </div>
            </div>

            {/* TAB 3 */}
            <div className={`tab ${activeTab === "tab-3" ? "active-tab" : ""}`}>
              <div className="inner-box">
                <figure className="image-box">
                  <Image
                    src="/assets/images/service/details-2.jpg"
                    alt="Immediate Hiring"
                    width={570}
                    height={550}
                    priority
                  />
                </figure>
                <div className="text">
                  <h3>Immediate Hiring</h3>
                  <p>
                    Many variations of passages of Lorem Ipsum are available,
                    but the majority have suffered alterations in some form.
                  </p>
                  <Link href="/temprory-staffing">
                    <i className="flaticon-right-arrow"></i> More Details
                  </Link>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
