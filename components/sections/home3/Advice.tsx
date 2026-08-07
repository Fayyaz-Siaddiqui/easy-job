
import Link from "next/link";

export default function Advice() {
  return (
    <>
        <section className="advice-section" style={{ backgroundImage: "url(/assets/images/background/advice-1.jpg)" }}>
            <div className="auto-container">
                <div className="content-inner clearfix">
                    <div className="text pull-left"><h2>Employment Advice for Your Business, <Link href="/contact">Start Here.</Link></h2></div>
                    {/* <ul className="social-links pull-right">
                        <li><Link href="/"><i className="fab fa-facebook-f"></i></Link></li>
                        <li><Link href="/"><i className="fab fa-twitter"></i></Link></li>
                        <li><Link href="/"><i className="fab fa-google-plus-g"></i></Link></li>
                        <li><Link href="/"><i className="fab fa-youtube"></i></Link></li>
                    </ul> */}
                </div>
            </div>
        </section>
    </>
  )
}
