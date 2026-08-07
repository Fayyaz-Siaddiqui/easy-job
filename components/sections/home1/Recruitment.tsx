
import Tilt from "@/components/elements/Tilt";
import Image from "next/image";
import Link from "next/link";

export default function Recruitment() {
  return (
    <>
        <section className="recruitment-technology">
            <div className="auto-container">
                <div className="row clearfix">
                    <div className="col-lg-6 col-md-12 col-sm-12 image-column">
                        <Tilt>
                            <figure className="image-box clearfix"><Image src="/assets/images/resource/recruitment-1.jpg" alt="Image" width={940} height={737} priority /></figure>
                        </Tilt>
                    </div>
                    <div className="col-lg-6 col-md-12 col-sm-12 content-column">
                        <div id="content_block_4">
                            <div className="content-box">
                                <div className="sec-title">
                                    <span className="top-title">ADVANCED RECRUITMENT</span>
                                    <h2>Solving Recruitment Using Technology</h2>
                                    <p>We combine human expertise with data-driven screening technologies to source, evaluate, and place the right candidates faster than traditional agencies.</p>
                                </div>
                                <div className="inner-box">
                                    <div className="single-item wow fadeInRight animated animated" data-wow-delay="00ms" data-wow-duration="1500ms">
                                        <div className="inner">
                                            <figure className="icon-box"><Image src="/assets/images/icons/icon-7.png" alt="Image" width={70} height={70} priority /></figure>
                                            <h3><span>01</span><Link href="/contact">Sourcing the Best<i className="flaticon-right-arrow"></i></Link></h3>
                                            <p>Advanced data filtering to discover hidden qualified professionals.</p>
                                        </div>
                                    </div>
                                    <div className="single-item wow fadeInRight animated animated" data-wow-delay="300ms" data-wow-duration="1500ms">
                                        <div className="inner">
                                            <figure className="icon-box"><Image src="/assets/images/icons/icon-8.png" alt="Image" width={70} height={70} priority /></figure>
                                            <h3><span>02</span><Link href="/contact">Precise Fitting<i className="flaticon-right-arrow"></i></Link></h3>
                                            <p>Deep evaluation algorithms for technical and cultural alignment.</p>
                                        </div>
                                    </div>
                                    <div className="single-item wow fadeInRight animated animated" data-wow-delay="600ms" data-wow-duration="1500ms">
                                        <div className="inner">
                                            <figure className="icon-box"><Image src="/assets/images/icons/icon-9.png" alt="Image" width={70} height={70} priority /></figure>
                                            <h3><span>03</span><Link href="/contact">Technical Team Building<i className="flaticon-right-arrow"></i></Link></h3>
                                            <p>Assembling skilled technical teams tailored to exact goals.</p>
                                        </div>
                                    </div>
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
