
import Image from "next/image";
import Link from "next/link";

interface PageTitleProps {
    title?: string;
    href?: string;
    category?: string;
    date?: string;
    month?: string;
    comments?: string;
    views?: string;
}

export default function PageTitle({
    title = "Does My Business Need a Director of Training?",
    href = "/blog-details",
    category = "Techniques",
    date = "21",
    month = "May",
    comments = "4 Cmnts",
    views = "10 Views",
}: PageTitleProps) {

    return (
            
        <section className="page-title" style={{ backgroundImage: "url(/assets/images/background/page-title-2.jpg)" }}>
            <div className="pattern-layer" style={{ backgroundImage: "url(/assets/images/shape/pattern-35.png)" }}></div>
            <div className="auto-container">
                <div className="post-box">
                    <div className="news-block-one">
                        <div className="inner-box">
                            <div className="lower-content">
                                <div className="inner">
                                    <span className="post-date">{date}<br/>{month}</span>
                                    <div className="category"><i className="flaticon-note"></i><p>{category}</p></div>
                                    <h2><Link href={href}>{title}</Link></h2>
                                    <ul className="post-info clearfix">
                                        <li><Image src="/assets/images/news/author-1.png" alt="Image" width={40} height={40} priority /><Link href={href}>Harley Reuban</Link></li>
                                        <li><i className="far fa-comment"></i><Link href={href}>{comments}</Link></li>
                                        <li><i className="far fa-eye"></i><Link href={href}>{views}</Link></li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
