import Image from "next/image";
import Link from "next/link";
import Layout from "@/components/layout/Layout";
import PostSlider from "@/components/sections/innersection/PostSlider";

export default function BlogList_Page() {

    return (
        <Layout headerStyle={1} footerStyle={4} breadcrumbTitle="Blog List View" breadcrumbTitleTwo="Your Staffing Needs are Unique and Always Evolving" breadcrumbTitleThree="Blog">
            
            <section className="sidebar-page-container blog-list">
                <div className="auto-container">
                    <div className="row clearfix">
                        <div className="col-lg-8 col-md-12 col-sm-12 content-side">
                            <div className="blog-list-content">
                                <div className="news-block-one wow fadeInUp animated animated" data-wow-delay="00ms" data-wow-duration="1500ms">
                                    <div className="inner-box">
                                        <figure className="image-box">
                                            <Link href="/blog/5-effective-ways-to-hire-more-workers"><Image src="/assets/images/news/news-7.jpg" alt="Image" width={770} height={600} priority /></Link>
                                            <span className="post-date">24<br />May</span>
                                        </figure>
                                        <div className="lower-content">
                                            <div className="inner">
                                                <div className="category"><i className="flaticon-note"></i><p>Human Resource</p></div>
                                                <h2><Link href="/blog/5-effective-ways-to-hire-more-workers">5 Effective Ways to Hire More Workers</Link></h2>
                                                <p>Explain to you how all this mistaken idea of denouncing pleasure & praising pain was born and I will give you a complete ...</p>
                                                <ul className="post-info clearfix">
                                                    <li><Image src="/assets/images/news/author-1.png" alt="Image" width={40} height={40} priority /><Link href="/blog">Harley Reuban</Link></li>
                                                    <li><i className="far fa-comment"></i><Link href="/blog">3 Cmnts</Link></li>
                                                    <li><i className="far fa-eye"></i><Link href="/blog">5 Views</Link></li>
                                                </ul>
                                                <div className="share-box">
                                                    <Link href="/blog-list" className="share-link"><i className="fas fa-share-alt"></i></Link>
                                                    <ul className="social-links clearfix">
                                                        <li><Link href="/blog-list"><i className="fab fa-facebook-f"></i></Link></li>
                                                        <li><Link href="/blog-list"><i className="fab fa-twitter"></i></Link></li>
                                                        <li><Link href="/blog-list"><i className="fab fa-google-plus-g"></i></Link></li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="news-block-one wow fadeInUp animated animated" data-wow-delay="00ms" data-wow-duration="1500ms">
                                    <div className="inner-box">
                                        <figure className="image-box">
                                            <Link href="/blog/does-my-business-need-a-director-of-training"><Image src="/assets/images/news/news-8.jpg" alt="Image" width={770} height={600} priority /></Link>
                                            <span className="post-date">23<br />May</span>
                                        </figure>
                                        <div className="lower-content">
                                            <div className="inner">
                                                <div className="category"><i className="flaticon-note"></i><p>Techiques</p></div>
                                                <h2><Link href="/blog/does-my-business-need-a-director-of-training">Does My Business Need a Director of Training?</Link></h2>
                                                <p>Indignation and dislike men who are so beguiled and demoralized by the charms of pleasure of the moment, so blinded by desire ...</p>
                                                <ul className="post-info clearfix">
                                                    <li><Image src="/assets/images/news/author-2.png" alt="Image" width={40} height={40} priority /><Link href="/blog">Harley Reuban</Link></li>
                                                    <li><i className="far fa-comment"></i><Link href="/blog">4 Cmnts</Link></li>
                                                    <li><i className="far fa-eye"></i><Link href="/blog">10 Views</Link></li>
                                                </ul>
                                                <div className="share-box">
                                                    <Link href="/blog-list" className="share-link"><i className="fas fa-share-alt"></i></Link>
                                                    <ul className="social-links clearfix">
                                                        <li><Link href="/blog-list"><i className="fab fa-facebook-f"></i></Link></li>
                                                        <li><Link href="/blog-list"><i className="fab fa-twitter"></i></Link></li>
                                                        <li><Link href="/blog-list"><i className="fab fa-google-plus-g"></i></Link></li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="news-block-one wow fadeInUp animated animated" data-wow-delay="00ms" data-wow-duration="1500ms">
                                    <div className="inner-box">

                                        <PostSlider/>

                                        <div className="lower-content">
                                            <div className="inner">
                                                <div className="category"><i className="flaticon-note"></i><p>Recruitment</p></div>
                                                <h2><Link href="/blog/what-are-the-2020-staffing-trends-in-usa">What are the 2020 Staffing Trends in USA</Link></h2>
                                                <p>These cases are perfectly simple and easy to distinguish. In a free hour, when our power of choice is untrammelled ...</p>
                                                <ul className="post-info clearfix">
                                                    <li><Image src="/assets/images/news/author-3.png" alt="Image" width={40} height={40} priority /><Link href="/blog">Harley Reuban</Link></li>
                                                    <li><i className="far fa-comment"></i><Link href="/blog">2 Cmnts</Link></li>
                                                    <li><i className="far fa-eye"></i><Link href="/blog">6 Views</Link></li>
                                                </ul>
                                                <div className="share-box">
                                                    <Link href="/blog-list" className="share-link"><i className="fas fa-share-alt"></i></Link>
                                                    <ul className="social-links clearfix">
                                                        <li><Link href="/blog-list"><i className="fab fa-facebook-f"></i></Link></li>
                                                        <li><Link href="/blog-list"><i className="fab fa-twitter"></i></Link></li>
                                                        <li><Link href="/blog-list"><i className="fab fa-google-plus-g"></i></Link></li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="news-block-one wow fadeInUp animated animated" data-wow-delay="00ms" data-wow-duration="1500ms">
                                    <div className="inner-box">
                                        <figure className="image-box">
                                            <Link href="/blog/top-10-questions-every-interviewer-must-ask"><Image src="/assets/images/news/news-11.jpg" alt="Image" width={770} height={600} priority /></Link>
                                            <span className="post-date">17<br />May</span>
                                        </figure>
                                        <div className="lower-content">
                                            <div className="inner">
                                                <div className="category"><i className="flaticon-note"></i><p>Techiques</p></div>
                                                <h2><Link href="/blog/top-10-questions-every-interviewer-must-ask">Top 10 Questions Every Interviewer Must Ask</Link></h2>
                                                <p>Indignation and dislike men who are so beguiled and demoralized by the charms of pleasure of the moment, so blinded by desire ...</p>
                                                <ul className="post-info clearfix">
                                                    <li><Image src="/assets/images/news/author-5.png" alt="Image" width={40} height={40} priority /><Link href="/blog">Harley Reuban</Link></li>
                                                    <li><i className="far fa-comment"></i><Link href="/blog">4 Cmnts</Link></li>
                                                    <li><i className="far fa-eye"></i><Link href="/blog">10 Views</Link></li>
                                                </ul>
                                                <div className="share-box">
                                                    <Link href="/blog-list" className="share-link"><i className="fas fa-share-alt"></i></Link>
                                                    <ul className="social-links clearfix">
                                                        <li><Link href="/blog-list"><i className="fab fa-facebook-f"></i></Link></li>
                                                        <li><Link href="/blog-list"><i className="fab fa-twitter"></i></Link></li>
                                                        <li><Link href="/blog-list"><i className="fab fa-google-plus-g"></i></Link></li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="news-block-one wow fadeInUp animated animated" data-wow-delay="00ms" data-wow-duration="1500ms">
                                    <div className="inner-box">
                                        <figure className="image-box">
                                            <Link href="/blog/everything-about-performance-appraisals"><Image src="/assets/images/news/news-12.jpg" alt="Image" width={770} height={600} priority /></Link>
                                            <span className="post-date">15<br />May</span>
                                        </figure>
                                        <div className="lower-content">
                                            <div className="inner">
                                                <div className="category"><i className="flaticon-note"></i><p>Recruitment</p></div>
                                                <h2><Link href="/blog/everything-about-performance-appraisals">Everything About Performance Appraisals</Link></h2>
                                                <p>These cases are perfectly simple and easy to distinguish. In a free hour, when our power of choice is untrammelled ...</p>
                                                <ul className="post-info clearfix">
                                                    <li><Image src="/assets/images/news/author-6.png" alt="Image" width={40} height={40} priority /><Link href="/blog">Harley Reuban</Link></li>
                                                    <li><i className="far fa-comment"></i><Link href="/blog">2 Cmnts</Link></li>
                                                    <li><i className="far fa-eye"></i><Link href="/blog">6 Views</Link></li>
                                                </ul>
                                                <div className="share-box">
                                                    <Link href="/blog-list" className="share-link"><i className="fas fa-share-alt"></i></Link>
                                                    <ul className="social-links clearfix">
                                                        <li><Link href="/blog-list"><i className="fab fa-facebook-f"></i></Link></li>
                                                        <li><Link href="/blog-list"><i className="fab fa-twitter"></i></Link></li>
                                                        <li><Link href="/blog-list"><i className="fab fa-google-plus-g"></i></Link></li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="pagination-wrapper">
                                    <ul className="pagination">
                                        <li><Link href="/blog-list"><i className="flaticon-arrowhead-thin-outline-to-the-left"></i></Link></li>
                                        <li><Link href="/blog-list" className="active">1</Link></li>
                                        <li><Link href="/blog-list">2</Link></li>
                                        <li><Link href="/blog-list"><i className="flaticon-right-arrow-2"></i></Link></li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-12 col-sm-12 sidebar-side">
                            <div className="blog-sidebar">
                                <div className="search-widget">
                                    <form action="/blog" method="post" className="search-form">
                                        <div className="form-group">
                                            <input type="search" name="search-field" placeholder="Keyword" required />
                                            <button type="submit"><i className="flaticon-loupe-1"></i></button>
                                        </div>
                                    </form>
                                </div>
                                <div className="sidebar-widget categories-widget">
                                    <div className="widget-title">
                                        <h3>Categories</h3>
                                        <i className="flaticon-note"></i>
                                    </div>
                                    <div className="widget-content">
                                        <ul className="list clearfix">
                                            <li><Link href="/blog/category/human-resource">Human Resource<span>[4]</span></Link></li>
                                            <li><Link href="/blog/category/payroll">Payroll<span>[3]</span></Link></li>
                                            <li><Link href="/blog/category/recruitment">Recruitment<span>[2]</span></Link></li>
                                            <li><Link href="/blog/category/salary">Salary<span>[5]</span></Link></li>
                                            <li><Link href="/blog/category/staffing">Staffing<span>[2]</span></Link></li>
                                            <li><Link href="/blog/category/techniques">Techniques<span>[8]</span></Link></li>
                                        </ul>
                                    </div>
                                </div>
                                <div className="sidebar-widget post-widget">
                                    <div className="widget-title">
                                        <h3>Recently Posted</h3>
                                        <i className="flaticon-calendar"></i>
                                    </div>
                                    <div className="widget-content">
                                        <div className="post">
                                            <figure className="post-thumb"><Link href="/blog/5-effective-ways-to-hire-more-workers"><Image src="/assets/images/news/post-1.jpg" alt="Image" width={75} height={75} priority /></Link></figure>
                                            <span className="post-date">2 hrs Ago</span>
                                            <h5><Link href="/blog/5-effective-ways-to-hire-more-workers">5 Effective Ways to Hire More Workers</Link></h5>
                                        </div>
                                        <div className="post">
                                            <figure className="post-thumb"><Link href="/blog/does-my-business-need-a-director-of-training"><Image src="/assets/images/news/post-2.jpg" alt="Image" width={75} height={75} priority /></Link></figure>
                                            <span className="post-date">21st june, 2020</span>
                                            <h5><Link href="/blog/does-my-business-need-a-director-of-training">Does My Business Need Director of Training?</Link></h5>
                                        </div>
                                        <div className="post">
                                            <figure className="post-thumb"><Link href="/blog/what-are-the-2020-staffing-trends-in-usa"><Image src="/assets/images/news/post-3.jpg" alt="Image" width={75} height={75} priority /></Link></figure>
                                            <span className="post-date">28th May, 2020</span>
                                            <h5><Link href="/blog/what-are-the-2020-staffing-trends-in-usa">What are the Staffing Trends in 2020</Link></h5>
                                        </div>
                                    </div>
                                </div>
                                <div className="sidebar-widget sidebar-tags">
                                    <div className="widget-title">
                                        <h3>Tag Cloud</h3>
                                        <i className="flaticon-hashtag"></i>
                                    </div>
                                    <div className="widget-content">
                                        <ul className="tags-list clearfix">
                                            <li><Link href="/blog">Consulting</Link></li>
                                            <li><Link href="/blog">Contract</Link></li>
                                            <li><Link href="/blog">E-books</Link></li>
                                            <li><Link href="/blog">E-books</Link></li>
                                            <li><Link href="/blog">Hiring</Link></li>
                                            <li><Link href="/blog">Industries</Link></li>
                                            <li><Link href="/blog">Media Kit</Link></li>
                                            <li><Link href="/blog">Outsourcing</Link></li>
                                            <li><Link href="/blog">Permanent</Link></li>
                                            <li><Link href="/blog">Permanent</Link></li>
                                            <li><Link href="/blog">Timesheets</Link></li>
                                        </ul>
                                    </div>
                                </div>
                                <div className="sidebar-widget gallery-widget">
                                    <div className="widget-title">
                                        <h3>Gallery</h3>
                                        <i className="flaticon-landscape"></i>
                                    </div>
                                    <div className="widget-content">
                                        <ul className="image-list clearfix">
                                            <li><figure className="image-box"><Link href="assets/images/news/gallery-1.jpg" className="lightbox-image" data-fancybox="gallery"><Image src="/assets/images/news/gallery-1.jpg" alt="Image" width={100} height={100} priority /></Link></figure></li>
                                            <li><figure className="image-box"><Link href="assets/images/news/gallery-2.jpg" className="lightbox-image" data-fancybox="gallery"><Image src="/assets/images/news/gallery-2.jpg" alt="Image" width={100} height={100} priority /></Link></figure></li>
                                            <li><figure className="image-box"><Link href="assets/images/news/gallery-3.jpg" className="lightbox-image" data-fancybox="gallery"><Image src="/assets/images/news/gallery-3.jpg" alt="Image" width={100} height={100} priority /></Link></figure></li>
                                            <li><figure className="image-box"><Link href="assets/images/news/gallery-4.jpg" className="lightbox-image" data-fancybox="gallery"><Image src="/assets/images/news/gallery-4.jpg" alt="Image" width={100} height={100} priority /></Link></figure></li>
                                            <li><figure className="image-box"><Link href="assets/images/news/gallery-5.jpg" className="lightbox-image" data-fancybox="gallery"><Image src="/assets/images/news/gallery-5.jpg" alt="Image" width={100} height={100} priority /></Link></figure></li>
                                            <li><figure className="image-box"><Link href="assets/images/news/gallery-6.jpg" className="lightbox-image" data-fancybox="gallery"><Image src="/assets/images/news/gallery-6.jpg" alt="Image" width={100} height={100} priority /></Link></figure></li>
                                        </ul>
                                    </div>
                                </div>
                                <div className="sidebar-resource">
                                    <div className="inner-box centred">
                                        <div className="pattern-layer">
                                            <div className="pattern-1" style={{ backgroundImage: "url(/assets/images/shape/pattern-47.png)" }}></div>
                                            <div className="pattern-2" style={{ backgroundImage: "url(/assets/images/shape/pattern-48.png)" }}></div>
                                        </div>
                                        <figure className="iocn-box"><Image src="/assets/images/icons/icon-68.png" alt="Image" width={87} height={90} priority /></figure>
                                        <h3>Educational Resources for Job Seekers</h3>
                                        <Link href="/blog">Guides & E-books<i className="flaticon-direct-download"></i></Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

        </Layout>
    )
}
