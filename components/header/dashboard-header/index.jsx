import Image from "next/image";
import Link from "next/link";
import { useContext, useEffect, useState } from "react";
import MainMenu from "../MainMenu";
import MobileMenu from "../MobileMenu";
import userContex from "../../../Context/userContex";
const HeaderDashBoard = () => {
  const i = useContext(userContex)
  const [navbar, setNavbar] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isRead,setIsRead] = useState(false)

  const handleToggle = () => {
    setIsOpen(!isOpen);
  };
  useEffect(()=>{
    setIsRead(i.readChanged)
  },[i.readChanged])
  useEffect(()=>{
    i.checkIsRead()
  },[])

  const changeBackground = () => {
    if (window.scrollY >= 10) {
      setNavbar(true);
    } else {
      setNavbar(false);
    }
  }

  useEffect(() => {
    window.addEventListener("scroll", changeBackground);
    const body = document.querySelector("body");
    if (isOpen) {
      body.classList.add("-is-sidebar-open");
    } else {
      body.classList.remove("-is-sidebar-open");
    }
  }, [isOpen]);

  return (
    <>
      <header
        className={`header -dashboard ${navbar ? "is-sticky bg-white" : ""}`}
      >
        <div className="header__container px-30 sm:px-20">
          <div className="-left-side">
            <Link href="/" className="header-logo">
            <div className=" font-bold text-xl text-blue-800" style={{fontWeight:'800',fontSize:'30px'}}>Boardzie</div>
              {/* <img src="/img/general/logo-dark.svg" alt="logo icon" /> */}
            </Link>
          </div>

          <div className="row justify-between items-center pl-60 lg:pl-20">
            <div className="col-auto">
              <div className="d-flex items-center">
                <button className="d-flex" onClick={handleToggle}>
                  <i className="icon-menu-2 text-20"></i>
                </button>

                <div className="single-field relative d-flex items-center md:d-none ml-30">
                  <input
                    className="pl-50 border-light text-dark-1 h-50 rounded-8"
                    type="email"
                    placeholder="Search"
                  />
                  <button className="absolute d-flex items-center h-full">
                    <i className="icon-search text-20 px-15 text-dark-1"></i>
                  </button>
                </div>
              </div>
            </div>

            <div className="col-auto">
              <div className="d-flex items-center">
                <div className="header-menu">
                  <div className="header-menu__content">
                  </div>
                </div>

                <div  className="row items-center x-gap-5 y-gap-20 pl-20 lg:d-none">
                  <Link href='/dashboard/messages' className="col-auto">
                    <button className={`button ${isRead && 'animate-bounce'} relative -blue-1-05 size-50 rounded-22 flex-center`}>
                      <i className="icon-email-2 text-20"></i>
                      {isRead && <div className="w-2 relative right-0 -top-2 h-2 rounded-full bg-lime-500"></div>}
                    </button>
                  </Link>
                  <div className="col-auto">
                    <button className="button -blue-1-05 size-50 rounded-22 flex-center">
                      <i className="icon-notification text-20"></i>
                    </button>
                  </div>
                </div>
                <div className="pl-15">
                  <Image
                    width={50}
                    height={50}
                    src="/img/avatars/3.png"
                    alt="image"
                    className="size-50 rounded-22 object-cover"
                  />
                </div>

                <div className="d-none xl:d-flex x-gap-20 items-center pl-20">
                  <div>
                    <button
                      className="d-flex items-center icon-menu text-20"
                      data-bs-toggle="offcanvas"
                      aria-controls="mobile-sidebar_menu"
                      data-bs-target="#mobile-sidebar_menu"
                    ></button>
                  </div>

                  <div
                    className="offcanvas offcanvas-start  mobile_menu-contnet "
                    tabIndex="-1"
                    id="mobile-sidebar_menu"
                    aria-labelledby="offcanvasMenuLabel"
                    data-bs-scroll="true"
                  >
                    <MobileMenu />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
};

export default HeaderDashBoard;
