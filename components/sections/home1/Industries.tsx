"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function Industries() {
  const [activeTab, setActiveTab] = useState("logistics");

  const tabs = [
    {
      id: "logistics",
      title: "Logistics & Services",
      image: "/assets/images/resource/industries-1.jpg",
      icon: "/assets/images/icons/icon-10.png",
    },
    {
      id: "hospitality",
      title: "Hospitality",
      image: "/assets/images/resource/industries-2.jpg",
      icon: "/assets/images/icons/icon-11.png",
    },
    {
      id: "manufacturing",
      title: "Manufacturing",
      image: "/assets/images/resource/industries-3.jpg",
      icon: "/assets/images/icons/icon-12.png",
    },
    {
      id: "education",
      title: "Education & Government",
      image: "/assets/images/resource/industries-4.jpg",
      icon: "/assets/images/icons/icon-13.png",
    },
    {
      id: "software",
      title: "Software/IT",
      image: "/assets/images/resource/industries-5.jpg",
      icon: "/assets/images/icons/icon-14.png",
    },
    {
      id: "frontline",
      title: "Front Line Support",
      image: "/assets/images/resource/industries-6.jpg",
      icon: "/assets/images/icons/icon-15.png",
    },
  ];

  return (
    <section className="industries-section bg-color-1 relative">
      <div
        className="pattern-layer absolute inset-0 bg-no-repeat bg-cover opacity-20"
        style={{ backgroundImage: "url(/assets/images/shape/pattern-7.png)" }}
      ></div>

      <div className="auto-container relative z-10">
        <div className="tabs-box">
          <div className="row clearfix">
            {/* === Left Buttons === */}
            <div className="col-xl-4 col-lg-12 col-sm-12 btn-column">
              <div className="sec-title light">
                <span className="top-title">Our Service Areas</span>
                <h2>Industries Hiring</h2>
              </div>

              <div className="tab-btn-box">
                <ul className="tab-btns tab-buttons clearfix">
                  {tabs.map((tab) => (
                    <li
                      key={tab.id}
                      className={`tab-btn ${activeTab === tab.id ? "active-btn" : ""}`}
                      onClick={() => setActiveTab(tab.id)}
                    >
                      <figure className="icon-box">
                        <Image
                          src={tab.icon}
                          alt={tab.title}
                          width={50}
                          height={50}
                          priority
                        />
                      </figure>
                      <h3>{tab.title}</h3>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* === Right Content === */}
            <div className="col-xl-8 col-lg-12 col-sm-12 content-column">
              <div className="tabs-content">
                {tabs.map(
                  (tab) =>
                    activeTab === tab.id && (
                      <div key={tab.id} className="tab active-tab">
                        <div className="inner-box">
                          <figure className="image-box">
                            <Image
                              src={tab.image}
                              alt={tab.title}
                              width={1115}
                              height={588}
                              priority
                            />
                          </figure>

                          <div className="content-box">
                            <div className="text">
                              <h2>{tab.title}</h2>
                              <span>26 Jobs in 10 Different Companies</span>
                            </div>
                            <div className="line"></div>
                            <div className="link">
                              <Link href="/">
                                <i className="flaticon-right-arrow-angle"></i>
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                    )
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
