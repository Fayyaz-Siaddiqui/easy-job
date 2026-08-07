'use client';

import { useState } from "react";
import Image from "next/image";

export default function FaqPage() {
  const [activeIndex, setActiveIndex] = useState<number | null>(1);

  const toggleAccordion = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const faqData = [
    {
      question: "01. What Kind of Services Offer?",
      answer:
        "To take a trivial example, which of us ever undertakes laborious physical exercise, except obtain some advantage from it? But who has any right.",
    },
    {
      question: "02. How Do I Start Hiring?",
      answer:
        "To take a trivial example, which of us ever undertakes laborious physical exercise, except obtain some advantage from it? But who has any right.",
    },
    {
      question: "03. What is the Job Approval Process?",
      answer:
        "To take a trivial example, which of us ever undertakes laborious physical exercise, except obtain some advantage from it? But who has any right.",
    },
    {
      question: "04. Why is the Job I Posted Not Approved Yet?",
      answer:
        "To take a trivial example, which of us ever undertakes laborious physical exercise, except obtain some advantage from it? But who has any right.",
    },
    {
      question: "05. What is the Refund Policy?",
      answer:
        "To take a trivial example, which of us ever undertakes laborious physical exercise, except obtain some advantage from it? But who has any right.",
    },
    {
      question: "06. What is Contractual Staffing?",
      answer:
        "To take a trivial example, which of us ever undertakes laborious physical exercise, except obtain some advantage from it? But who has any right.",
    },
  ];

  return (
      <section className="faq-section">
        <div className="auto-container">
          <div className="row clearfix">
            <div className="col-lg-6 col-md-12 col-sm-12 image-column">
              <figure className="image-box">
                <Image
                  src="/assets/images/resource/faq-1.png"
                  alt="Image"
                  width={570}
                  height={678}
                  priority
                />
              </figure>
            </div>

            <div className="col-lg-6 col-md-12 col-sm-12 inner-column">
              <div className="inner-box">
                <div className="sec-title">
                  <span className="top-title">Employer FAQ&apos;s</span>
                  <h2>You&apos;ll Find Answers Here!</h2>
                </div>

                <ul className="accordion-box">
                  {faqData.map((item, index) => (
                    <li
                      key={index}
                      className={`accordion block ${
                        activeIndex === index ? "active-block" : ""
                      }`}
                    >
                      <div
                        className={`acc-btn ${
                          activeIndex === index ? "active" : ""
                        }`}
                        onClick={() => toggleAccordion(index)}
                      >
                        <div className="icon-outer"></div>
                        <h5>{item.question}</h5>
                      </div>

                      <div
                        className={`acc-content ${
                          activeIndex === index ? "current" : ""
                        }`}
                        style={{
                          display: activeIndex === index ? "block" : "none",
                        }}
                      >
                        <div className="text">
                          <p>{item.answer}</p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
  );
}
