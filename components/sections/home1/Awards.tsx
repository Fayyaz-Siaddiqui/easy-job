
import Tilt from "@/components/elements/Tilt";
import Image from "next/image";

export default function Award() {
  return (
    <>
        <section className="awards-section">
            <div className="pattern-layer" style={{ backgroundImage: "url(/assets/images/shape/pattern-10.png)" }}></div>
            <div className="auto-container">
                <div className="sec-title centred">
                    <span className="top-title">RECOGNITION</span>
                    <h2>Awards & Major Achievements</h2>
                    <p>Celebrating over a decade of excellence, industry recognition, and trusted client partnerships.</p>
                </div>
                <div className="row clearfix">
                    <div className="col-lg-4 col-md-12 col-sm-12 inner-column">
                        <div className="inner-block">
                            <div className="single-award-block">
                                <div className="inner-box">
                                    <div className="upper-box">
                                        <figure className="icon-box"><Image src="/assets/images/icons/icon-19.png" alt="Image" width={60} height={60} priority /></figure>
                                        <h3>Best of Staffing Talent Award</h3>
                                    </div>
                                    <ul className="lower-box">
                                        <li><span>Year</span>:2020 - 2022</li>
                                        <li><span>Award For</span>:Outstanding Candidate Placement Quality</li>
                                    </ul>
                                </div>
                            </div>
                            <div className="single-award-block">
                                <div className="inner-box">
                                    <div className="upper-box">
                                        <figure className="icon-box"><Image src="/assets/images/icons/icon-19.png" alt="Image" width={60} height={60} priority /></figure>
                                        <h3>Best Company to Work In Texas</h3>
                                    </div>
                                    <ul className="lower-box">
                                        <li><span>Year</span>:2020</li>
                                        <li><span>Award For</span>:Workplace Culture & Employee Excellence</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-12 col-sm-12 image-column">
                        <Tilt>
                            <figure className="image-box"><Image src="/assets/images/resource/award-1.png" alt="Image" width={370} height={450} priority /></figure>
                        </Tilt>
                    </div>
                    <div className="col-lg-4 col-md-12 col-sm-12 inner-column">
                        <div className="inner-block">
                            <div className="single-award-block">
                                <div className="inner-box">
                                    <div className="upper-box">
                                        <figure className="icon-box"><Image src="/assets/images/icons/icon-19.png" alt="Image" width={60} height={60} priority /></figure>
                                        <h3>Fast Growing Staffing Firms</h3>
                                    </div>
                                    <ul className="lower-box">
                                        <li><span>Year</span>:2020</li>
                                        <li><span>Award by</span>:Rapid Market Expansion & Client Retention</li>
                                    </ul>
                                </div>
                            </div>
                            <div className="single-award-block">
                                <div className="inner-box">
                                    <div className="upper-box">
                                        <figure className="icon-box"><Image src="/assets/images/icons/icon-19.png" alt="Image" width={60} height={60} priority /></figure>
                                        <h3>Best of Staffing Client Satisfaction</h3>
                                    </div>
                                    <ul className="lower-box">
                                        <li><span>Year</span>:2015 - 2018</li>
                                        <li><span>Award For</span>:Highest Rated Partner Satisfaction Score</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </>
  )
}
