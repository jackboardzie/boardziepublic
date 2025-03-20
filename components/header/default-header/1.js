import Link from "next/link";
import { useEffect, useState } from "react";
import MainMenu from "../MainMenu";
import MobileMenu from "../MobileMenu";
import CurrenctyMegaMenu from "../CurrenctyMegaMenu";
import LanguageMegaMenu from "../LanguageMegaMenu";
import { useTranslation } from "react-i18next";
import Image from "next/image";
const Header1 = () => {
  const [navbar, setNavbar] = useState(true);
  const {t} = useTranslation()
  const changeBackground = () => {
    if (window.scrollY >= 10) {
      setNavbar(true);
    } else {
    }
    }



  return (
    <>
      <header className={`header bg-white ${navbar ? " is-sticky" : ""}`}>
        <div className="header__container container">
          <div className="row justify-between items-center">
            <div className="col-auto">
              <div className="d-flex items-center">
                <Link href="/" className="header-logo mr-20">
                  <img src="/img/general/logo.png" alt="Boardzie logo" />
                  {/* <div className="text-dark-1 font-bold text-xl" style={{fontWeight:'800',fontSize:'30px'}}>Boardzie</div> */}
                  {/* <img src="/img/general/logo-dark.svg" alt="logo icon" /> */}
                </Link>
                {/* End logo */}
              </div>
              {/* End d-flex */}
            </div>
            {/* End col */}

            <div className="col-auto">
              <div className="d-flex items-center">
                <div className="header-menu">
                  <div className="header-menu__content">
                    {/* <MainMenu style="text-white" /> */}
                  </div>
                </div>
                {/* End header-menu */}

                {/* Start btn-group */}
                  <LanguageMegaMenu textClass="text-dark-1" />
                <div className="d-flex items-center ml-20 is-menu-opened-hide md:d-none">
                <div className="row x-gap-20 items-center ">
                  <CurrenctyMegaMenu textClass="text-dark-1" />
                  <div className="col-auto">
                    <div className="w-1 h-20 bg-white-20" />
                  </div>
                </div>
                <Link
                  target="_blank"
                    href="https://customer.cartrawler.com/"
                    rel="nofollow"
                    className="button px-30 fw-400 text-14 border-dark-1 -blue-1 py-3 text-dark-1 ml-20"
                  >
                   {t('Register')}
                  </Link>
                </div>
                {/* End btn-group */}

                {/* Start mobile menu icon */}
                <div className="hidden xl:flex x-gap-20 items-center pl-30 text-white">
                  <div>
                    <Link
                      href="/others-pages/login"
                      className="d-flex items-center icon-user text-inherit"
                    />
                  </div>
                  <div>
                    <button
                      className=" items-center d-none icon-menu text-inherit text-20"
                      data-bs-toggle="offcanvas"
                      aria-controls="mobile-sidebar_menu"
                      data-bs-target="#mobile-sidebar_menu"
                    />

                    <div
                      className="offcanvas offcanvas-start  mobile_menu-contnet"
                      tabIndex="-1"
                      id="mobile-sidebar_menu"
                      aria-labelledby="offcanvasMenuLabel"
                      data-bs-scroll="true"
                    >
                      <MobileMenu />
                      {/* End MobileMenu */}
                    </div>
                  </div>
                </div>
                {/* End mobile menu icon */}
              </div>
            </div>
            {/* End col-auto */}
          </div>
          {/* End .row */}
        </div>
      </header>
       
    </>
  );
};

export default Header1;
