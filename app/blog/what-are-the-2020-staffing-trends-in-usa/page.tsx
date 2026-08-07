import Image from "next/image";
import Link from "next/link";
import Layout from "@/components/layout/Layout";
import PageTitle from "@/components/sections/innersection/PageTitle";

const post = {
  title: "What are the 2020 Staffing Trends in USA",
  href: "/blog/what-are-the-2020-staffing-trends-in-usa",
  category: "Recruitment",
  date: "22",
  month: "May",
  comments: "4 Cmnts",
  views: "6 Views",
  image: "/assets/images/news/news-9.jpg",
  introParagraphs: [
    "The hiring landscape is evolving rapidly, demanding higher agility, remote adaptability, and data-driven talent sourcing models.",
    "Organizations that modernize their recruitment practices stay competitive and secure high-performing talent ahead of market shifts."
  ],
  sectionTitle: "Key Staffing Trends",
  sectionParagraphs: [
    "Flexible employment options, automated screening, and skill-based hiring have become essential pillars of modern talent planning.",
    "Companies are leveraging specialized recruitment partners to execute urgent hiring drives rather than relying solely on internal pipelines."
  ],
  checklistTitle: "Trend Checklist",
  checklistIntro: "Use these points when reviewing your staffing plan:",
  checklistItems: [
    "Adopt remote-first onboarding and assessment workflows.",
    "Establish clear and transparent communication throughout interviews.",
    "Implement predictive analytics for workforce planning."
  ],
  quoteText: "A modern staffing strategy enables businesses to adapt before talent market demands shift.",
  quoteAuthor: "Lead Talent Strategist",
  closingParagraphs: [
    "Aligning your talent acquisition framework with current workforce trends ensures agility, speed, and sustained business growth."
  ],
};

export default function Page() {
  return (
    <Layout headerStyle={3} footerStyle={3}>
      <PageTitle title={post.title} href={post.href} category={post.category} date={post.date} month={post.month} comments={post.comments} views={post.views}/>

      <section className="sidebar-page-container blog-details">
        <div className="auto-container">
          <div className="row clearfix">
            <div className="col-lg-8 col-md-12 col-sm-12 content-side">
              <div className="blog-details-content">
                <div className="inner-box">
                  <div className="post-time"><h3><i className="flaticon-clock"></i>Estimated Reading Time: 4 minutes</h3></div>
                  <figure className="image-box blog-detail-main-image"><Image src={post.image} alt={post.title} width={770} height={600} priority /></figure>
                  <div className="text">
                    {post.introParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                    <h2>{post.sectionTitle}</h2>
                    {post.sectionParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                    <h3>{post.checklistTitle}</h3>
                    <p>{post.checklistIntro}</p>
                    <ul className="list">
                      {post.checklistItems.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                  </div>
                  <div className="two-column">
                    <div className="row clearfix">
                      <div className="col-lg-6 col-md-6 col-sm-12 content-column">
                        <div className="content-box" style={{ backgroundImage: "url(/assets/images/news/blog-details-2.jpg)" }}>
                          <div className="pattern-layer" style={{ backgroundImage: "url(/assets/images/shape/pattern-49.png)" }}></div>
                          <div className="inner">
                            <figure className="icon-box"><Image src="/assets/images/icons/icon-69.png" alt="Icon" width={50} height={39} priority /></figure>
                            <p>{post.quoteText}</p>
                            <h3>- {post.quoteAuthor}</h3>
                          </div>
                        </div>
                      </div>
                      <div className="col-lg-6 col-md-6 col-sm-12 image-column">
                        <figure className="image-box"><Image src="/assets/images/news/blog-details-5.jpg" alt="Image" width={370} height={370} priority /></figure>
                      </div>
                    </div>
                  </div>
                  <div className="text">
                    {post.closingParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                  </div>
                </div>
                <div className="post-share-option">
                  <div className="icon-box"><i className="flaticon-hashtag"></i></div>
                  <ul className="tag-list centred">
                    <li><Link href="/blog">Consulting</Link></li>
                    <li><Link href="/blog">Outsourcing</Link></li>
                    <li><Link href="/blog">Timesheets</Link></li>
                  </ul>
                  <div className="social-box">
                    <ul className="social-links clearfix">
                      <li><Link href={post.href}><i className="fab fa-facebook-f"></i>Facebook</Link></li>
                      <li><Link href={post.href}><i className="fab fa-twitter"></i>Twitter</Link></li>
                      <li><Link href={post.href}><i className="fab fa-google-plus-g"></i>Google +</Link></li>
                      <li><Link href={post.href}><i className="fab fa-linkedin-in"></i>Linkedin</Link></li>
                    </ul>
                  </div>
                </div>
                <div className="author-box centred">
                  <div className="inner">
                    <div className="icon-layer" style={{ backgroundImage: "url(/assets/images/icons/icon-70.png)" }}></div>
                    <figure className="signature"><Image src="/assets/images/icons/signature-2.png" alt="Signature" width={155} height={101} priority /></figure>
                    <figure className="image-box"><Image src="/assets/images/news/author-7.png" alt="Image" width={100} height={100} priority /></figure>
                    <h3>Sarah Romio</h3>
                    <span>View all post: <Link href="/blog">http://my.blog.com</Link></span>
                    <p>Specializing in global talent acquisition models, workforce planning, and helping scaling companies implement modern hiring ecosystems.</p>
                    <ul className="social-links">
                      <li><Link href={post.href}><i className="fab fa-facebook-f"></i></Link></li>
                      <li><Link href={post.href}><i className="fab fa-twitter"></i></Link></li>
                      <li><Link href={post.href}><i className="fab fa-linkedin-in"></i></Link></li>
                    </ul>
                  </div>
                </div>
                <div className="nav-btn-box">
                  <div className="row clearfix">
                    <div className="col-lg-6 col-md-6 col-sm-12 btn-column">
                      <div className="left-btn">
                        <figure className="image-box"><Image src="/assets/images/resource/nav-btn-1.jpg" alt="Image" width={70} height={70} priority /></figure>
                        <div className="inner">
                          <Link href="/blog/5-effective-ways-to-hire-more-workers"><i className="flaticon-left-1"></i>Prev Post</Link>
                          <h5>5 Effective Ways to Hire More Workers</h5>
                        </div>
                      </div>
                    </div>
                    <div className="col-lg-6 col-md-6 col-sm-12 btn-column">
                      <div className="right-btn">
                        <figure className="image-box"><Image src="/assets/images/resource/nav-btn-2.jpg" alt="Image" width={70} height={70} priority /></figure>
                        <div className="inner">
                          <Link href="/blog/does-my-business-need-a-director-of-training">Next Post<i className="flaticon-right-1"></i></Link>
                          <h5>Does My Business Need a Director of Training?</h5>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="comment-box">
                  <div className="group-title"><h2>Comments</h2></div>
                  <div className="comment">
                    <figure className="thumb-box"><Image src="/assets/images/news/comment-1.jpg" alt="Image" width={80} height={80} priority /></figure>
                    <div className="comment-inner">
                      <div className="comment-info">
                        <h3>Helen Mendoza</h3>
                        <span className="comment-time">May 14, 2020 [11.00am]</span>
                      </div>
                      <p>Skill-based hiring has significantly improved the quality of candidates we bring into our technical teams!</p>
                      <Link href={post.href} className="reply-btn"><i className="flaticon-reply"></i>Reply</Link>
                    </div>
                  </div>
                  <div className="comment reply-comment">
                    <figure className="thumb-box"><Image src="/assets/images/news/comment-2.jpg" alt="Image" width={80} height={80} priority /></figure>
                    <div className="comment-inner">
                      <div className="comment-info">
                        <h3>William Cobus</h3>
                        <span className="comment-time">May 14, 2020 [11.00am]</span>
                      </div>
                      <p>Spot on analysis of market shifts. Flexible hiring options are definitely necessary for keeping top talent engaged.</p>
                      <Link href={post.href} className="reply-btn"><i className="flaticon-reply"></i>Reply</Link>
                    </div>
                  </div>
                </div>
                <div className="comments-form-area">
                  <div className="group-title">
                    <h2>Send Your Comment</h2>
                    <p>Your email address will not be published. Required fields are marked *</p>
                  </div>
                  <form action={post.href} method="post" className="comment-form">
                    <div className="row clearfix">
                      <div className="col-lg-6 col-md-6 col-sm-12 form-group"><input type="text" name="name" placeholder="Your Name *" required /></div>
                      <div className="col-lg-6 col-md-6 col-sm-12 form-group"><input type="email" name="email" placeholder="Email Address *" required /></div>
                      <div className="col-lg-12 col-md-12 col-sm-12 form-group"><textarea name="message" placeholder="Comment ..."></textarea></div>
                      <div className="col-lg-12 col-md-12 col-sm-12 form-group message-btn"><button type="submit" className="theme-btn-one">Send Message</button></div>
                    </div>
                  </form>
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



