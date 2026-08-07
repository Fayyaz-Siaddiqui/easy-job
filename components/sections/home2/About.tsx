
import VideoModal from "@/components/elements/VideoPopup";
import Image from "next/image";

export default function About() {
  return (
    <>
        <section className="about-style-two" id="about">
            <div className="auto-container">
                <div className="inner-container">
                    <div className="row clearfix">
                        <div className="col-lg-6 col-md-12 col-sm-12 content-column">
                            <div id="image_block_1">
                                <div className="image-box">
                                    <div className="pattern-layer" style={{ backgroundImage: "url(/assets/images/shape/pattern-14.png)" }}></div>
                                    <div className="video-inner" style={{ backgroundImage: "url(/assets/images/resource/video-bg-1.jpg)" }}>
                                        <VideoModal/>
                                        <div className="border"></div>
                                    </div>
                                    <figure className="image-1"><Image src="/assets/images/resource/about-2.jpg" alt="Image" width={470} height={365} priority /></figure>
                                    <figure className="image-2 wow slideInLeft animated animated" data-wow-delay="00ms"><Image src="/assets/images/resource/briefcase-1.png" alt="Image" width={234} height={200} priority /></figure>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6 col-md-12 col-sm-12 content-column">
                            <div id="content_block_3">
                                <div className="content-box">
                                    <div className="sec-title">
                                        <span className="top-title">About Our Agency</span>
                                        <h2>Reliable & Cost Efficiant Recruitment Agency</h2>
                                    </div>
                                    <div className="text">
                                        <p>Long established fact that reader will be distracted the readable of pages when looking at its layout. The point using lorem ipsum has a more-or-less normal distribution of letters.</p>
                                    </div>
                                    <div className="author-box">
                                        <div className="author-text">
                                            <h3>Pathway for both employer and employee.</h3>
                                        </div>
                                        <div className="author-info">
                                            <figure className="author-thumb"><Image src="/assets/images/resource/author-1.webp" alt="Image" width={60} height={60} priority /></figure>
                                            <h4>Daniel Primera</h4>
                                            <span className="designation">Founder</span>
                                            <figure className="signature"><Image src="/assets/images/icons/signature-1.png" alt="Image" width={150} height={70} priority /></figure>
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
