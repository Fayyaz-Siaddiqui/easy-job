import Image from "next/image";
import Link from "next/link";
import Layout from "@/components/layout/Layout";

const categories = [
    { name: "Human Resource", slug: "human-resource" },
    { name: "Payroll", slug: "payroll" },
    { name: "Recruitment", slug: "recruitment" },
    { name: "Salary", slug: "salary" },
    { name: "Staffing", slug: "staffing" },
    { name: "Techniques", slug: "techniques" },
];

const blogPosts = [
    {
        title: "5 Effective Ways to Hire More Workers",
        slug: "5-effective-ways-to-hire-more-workers",
        category: "Human Resource",
        image: "/assets/images/news/news-1.jpg",
        date: "24",
        month: "May",
        comments: "3 Cmnts",
        delay: "00ms",
    },
    {
        title: "Does My Business Need a Director of Training?",
        slug: "does-my-business-need-a-director-of-training",
        category: "Techniques",
        image: "/assets/images/news/news-2.jpg",
        date: "23",
        month: "May",
        comments: "5 Cmnts",
        delay: "300ms",
    },
    {
        title: "What are the 2020 Staffing Trends in USA",
        slug: "what-are-the-2020-staffing-trends-in-usa",
        category: "Recruitment",
        image: "/assets/images/news/news-3.jpg",
        date: "22",
        month: "May",
        comments: "4 Cmnts",
        delay: "00ms",
    },
    {
        title: "Recognizing Our Award Winning Team",
        slug: "recognizing-our-award-winning-team",
        category: "Human Resource",
        image: "/assets/images/news/news-4.jpg",
        date: "21",
        month: "May",
        comments: "3 Cmnts",
        delay: "300ms",
    },
    {
        title: "What Is the Career Path to Becoming an HR?",
        slug: "what-is-the-career-path-to-becoming-an-hr",
        category: "Techniques",
        image: "/assets/images/news/news-5.jpg",
        date: "20",
        month: "May",
        comments: "5 Cmnts",
        delay: "00ms",
    },
    {
        title: "Why Paying a Fair Salary is More Important?",
        slug: "why-paying-a-fair-salary-is-more-important",
        category: "Recruitment",
        image: "/assets/images/news/news-6.jpg",
        date: "19",
        month: "May",
        comments: "4 Cmnts",
        delay: "300ms",
    },
];

const getCategorySlug = (category: string) =>
    category.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

interface BlogGridContentProps {
    selectedCategory?: string;
}

export function BlogGridContent({ selectedCategory }: BlogGridContentProps = {}) {
    const activeCategory = categories.find((category) => category.slug === selectedCategory);
    const visiblePosts = activeCategory
        ? blogPosts.filter((post) => getCategorySlug(post.category) === activeCategory.slug)
        : blogPosts;

    return (
        <Layout headerStyle={3} footerStyle={3} breadcrumbTitle={activeCategory?.name || "Blog"} breadcrumbTitleTwo="Industry Expertise, Hiring Trends, & Modern HR Strategies">
            
            <section className="sidebar-page-container blog-grid">
                <div className="auto-container">
                    <div className="row clearfix">
                        <div className="col-lg-8 col-md-12 col-sm-12 content-side">
                            <div className="blog-grid-content">
                                <div className="row clearfix">
                                    {visiblePosts.map((post) => (
                                        <div className="col-lg-6 col-md-6 col-sm-12 news-block" key={post.slug}>
                                            <div className="news-block-one wow fadeInUp animated animated" data-wow-delay={post.delay} data-wow-duration="1500ms">
                                                <div className="inner-box">
                                                    <figure className="image-box">
                                                        <Link href={`/blog/${post.slug}`}><Image src={post.image} alt={post.title} width={370} height={490} priority /></Link>
                                                        <span className="post-date">{post.date}<br />{post.month}</span>
                                                    </figure>
                                                    <div className="lower-content">
                                                        <div className="inner">
                                                            <div className="category"><i className="flaticon-note"></i><p>{post.category}</p></div>
                                                            <h3><Link href={`/blog/${post.slug}`}>{post.title}</Link></h3>
                                                            <ul className="post-info clearfix">
                                                                <li><i className="far fa-user"></i><Link href="/blog">Harley Reuban</Link></li>
                                                                <li><i className="far fa-comment"></i><Link href="/blog">{post.comments}</Link></li>
                                                            </ul>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                {visiblePosts.length === 0 && (
                                    <div className="text centred">
                                        <h3>No blogs found in this category.</h3>
                                    </div>
                                )}
                                {!activeCategory && <div className="more-btn centred"><Link href="/blog">Load More</Link></div>}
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
                                            {categories.map((category) => {
                                                const count = blogPosts.filter((post) => getCategorySlug(post.category) === category.slug).length;

                                                return (
                                                    <li key={category.slug}>
                                                        <Link href={`/blog/category/${category.slug}`}>
                                                            {category.name}<span>[{count}]</span>
                                                        </Link>
                                                    </li>
                                                );
                                            })}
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
                                {/* <div className="sidebar-widget sidebar-tags">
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
                                </div> */}
                                {/* <div className="sidebar-widget gallery-widget">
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
                                </div> */}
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

export default function BlogGrid_Page() {
    return <BlogGridContent />;
}
