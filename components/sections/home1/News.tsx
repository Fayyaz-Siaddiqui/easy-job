
import Image from "next/image";
import Link from "next/link";

export default function News() {
  return (
    <>
        <section className="news-section">
            <div className="auto-container">
                <div className="sec-title centred">
                    <span className="top-title">News & Updates</span>
                    <h2>Featured News and Updates</h2>
                    <p>Long established fact that a reader will be distracted by the <br />readable content of a page.</p>
                </div>
                <div className="row clearfix">
                    <div className="col-lg-4 col-md-6 col-sm-12 news-block">
                        <div className="news-block-one wow fadeInUp animated animated" data-wow-delay="00ms" data-wow-duration="1500ms">
                            <div className="inner-box">
                                <figure className="image-box">
                                    <Link href="/blog/5-effective-ways-to-hire-more-workers"><Image src="/assets/images/news/news-1.jpg" alt="Image" width={370} height={490} priority /></Link>
                                    <span className="post-date">21<br />May</span>
                                </figure>
                                <div className="lower-content">
                                    <div className="inner">
                                        <div className="category"><i className="flaticon-note"></i><p>Human Resource</p></div>
                                        <h3><Link href="/blog/5-effective-ways-to-hire-more-workers">5 Effective Ways to Hire More Workers</Link></h3>
                                        <ul className="post-info clearfix">
                                            <li><i className="far fa-user"></i><Link href="index.html">Harley Reuban</Link></li>
                                            <li><i className="far fa-comment"></i><Link href="index.html">3 Cmnts</Link></li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-6 col-sm-12 news-block">
                        <div className="news-block-one wow fadeInUp animated animated" data-wow-delay="300ms" data-wow-duration="1500ms">
                            <div className="inner-box">
                                <figure className="image-box">
                                    <Link href="/blog/does-my-business-need-a-director-of-training"><Image src="/assets/images/news/news-2.jpg" alt="Image" width={370} height={490} priority /></Link>
                                    <span className="post-date">20<br />May</span>
                                </figure>
                                <div className="lower-content">
                                    <div className="inner">
                                        <div className="category"><i className="flaticon-note"></i><p>Techiques</p></div>
                                        <h3><Link href="/blog/does-my-business-need-a-director-of-training">Does My Business Need a Director of Training?</Link></h3>
                                        <ul className="post-info clearfix">
                                            <li><i className="far fa-user"></i><Link href="index.html">Harley Reuban</Link></li>
                                            <li><i className="far fa-comment"></i><Link href="index.html">5 Cmnts</Link></li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-6 col-sm-12 news-block">
                        <div className="news-block-one wow fadeInUp animated animated" data-wow-delay="600ms" data-wow-duration="1500ms">
                            <div className="inner-box">
                                <figure className="image-box">
                                    <Link href="/blog/what-are-the-2020-staffing-trends-in-usa"><Image src="/assets/images/news/news-3.jpg" alt="Image" width={370} height={490} priority /></Link>
                                    <span className="post-date">19<br />May</span>
                                </figure>
                                <div className="lower-content">
                                    <div className="inner">
                                        <div className="category"><i className="flaticon-note"></i><p>Recruitment</p></div>
                                        <h3><Link href="/blog/what-are-the-2020-staffing-trends-in-usa">What are the 2020 Staffing Trends in USA</Link></h3>
                                        <ul className="post-info clearfix">
                                            <li><i className="far fa-user"></i><Link href="index.html">Harley Reuban</Link></li>
                                            <li><i className="far fa-comment"></i><Link href="index.html">4 Cmnts</Link></li>
                                        </ul>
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
