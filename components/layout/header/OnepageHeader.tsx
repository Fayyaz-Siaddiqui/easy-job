import Link from "next/link";
import Image from "next/image";
import HeaderTop from "./HeaderTop";
import OnepageMenu from "../OnepageMenu";
import OnepageMobileMenu from "../OnepageMobileMenu";

// ✅ Define props type
type Header2Props = {
  scroll: boolean;
  handleMobileMenu: () => void;
  handlePopup: () => void;
};

export default function Header2({ scroll, handleMobileMenu, handlePopup }: Header2Props) {
  return (
    <>
      {/* main header */}
      <header className={`main-header style-two ${scroll ? "fixed-header" : ""}`}>
        <HeaderTop/>
        <div className="header-lower">
            <div className="outer-box clearfix">
                <div className="menu-area pull-left">
                    <figure className="logo-box"><Link href="/"><Image src="/assets/images/logo.png" alt="Image" width={149} height={45} priority /></Link></figure>
                    <div className="mobile-nav-toggler" onClick={handleMobileMenu}>
                        <i className="icon-bar"></i>
                        <i className="icon-bar"></i>
                        <i className="icon-bar"></i>
                    </div>
                    <nav className="main-menu navbar-expand-md navbar-light">
                        <div className="collapse navbar-collapse show clearfix" id="navbarSupportedContent">
                            <OnepageMenu/>
                        </div>
                    </nav>
                </div>
                <ul className="menu-right-content pull-right clearfix">
                    <li>
                        <div className="search-btn">
                            <button type="button" className="search-toggler" onClick={handlePopup}><i className="flaticon-loupe-1"></i></button>
                        </div>
                    </li>
                    <li>
                        <div className="language">
                            <div className="lang-btn">
                                <i className="icon flaticon-planet-earth"></i>
                                <span className="txt">EN</span>
                                <span className="arrow fa fa-angle-down"></span>
                            </div>
                            <div className="lang-dropdown">
                                <ul>
                                    <li><Link href="/">German</Link></li>
                                    <li><Link href="/">Italian</Link></li>
                                    <li><Link href="/">Chinese</Link></li>
                                    <li><Link href="/">Russian</Link></li>
                                </ul>
                            </div>
                        </div>
                    </li>
                    <li>
                        <Link href="/" className="theme-btn-one">Appointment</Link>
                    </li>
                </ul>
            </div>
        </div>

        {/* sticky header */}
        <div className={`sticky-header ${scroll ? "animated slideInDown" : ""}`}>
          <div className="outer-box clearfix">
                <div className="menu-area pull-left">
                    <figure className="logo-box"><Link href="/"><Image src="/assets/images/small-logo.png" alt="Image" width={110} height={175} priority /></Link></figure>
                    <nav className="main-menu clearfix">
                      <OnepageMenu/>
                    </nav>
                </div>
                <ul className="menu-right-content pull-right clearfix">
                    <li>
                        <div className="search-btn">
                            <button type="button" className="search-toggler" onClick={handlePopup}><i className="flaticon-loupe-1"></i></button>
                        </div>
                    </li>
                    <li>
                        <div className="language">
                            <div className="lang-btn">
                                <i className="icon flaticon-planet-earth"></i>
                                <span className="txt">EN</span>
                                <span className="arrow fa fa-angle-down"></span>
                            </div>
                            <div className="lang-dropdown">
                                <ul>
                                    <li><Link href="/">German</Link></li>
                                    <li><Link href="/">Italian</Link></li>
                                    <li><Link href="/">Chinese</Link></li>
                                    <li><Link href="/">Russian</Link></li>
                                </ul>
                            </div>
                        </div>
                    </li>
                    <li>
                        <Link href="/" className="theme-btn-one">Appointment</Link>
                    </li>
                </ul>
            </div>
        </div>

        {/* ✅ Fixed MobileMenu props */}
        <OnepageMobileMenu
          isSidebar={false}
          handleMobileMenu={handleMobileMenu}
        />
      </header>
    </>
  );
}
