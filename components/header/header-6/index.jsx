import Link from "next/link";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useMainContext } from "../../context/MainContext";
import ProfileDropdown from "./ProfileDropdown";
import { useRouter } from "next/router";
import { useAuth } from "../../context/AuthContext";
import MobileMenu from "../MobileMenu";
import { LuMapPinPlus } from "react-icons/lu";
import AddListing from "../../Buttons/AddListing"
import CustomTooltip from "../../ui/Tooltip/CustomTooltip"

const Header1 = () => {
  const router = useRouter();
  const [navbar, setNavbar] = useState(true);
  const [isRead, setIsRead] = useState(false);
  const { user } = useAuth();
  const { useModal } = useMainContext();
  const [showMenu, setShowMenu] = useState(false);
  const { t } = useTranslation();
  const changeBackground = () => {
    if (window.scrollY >= 10) {
      setNavbar(true);
    } else {
      setNavbar(false);
    }
  };

  useEffect(() => {
    window.addEventListener("scroll", changeBackground);
  }, []);

  return (
    <>
      <nav className="bg-white border-gray-200 ">
        <div className=" relative flex flex-wrap items-center justify-between mx-auto p-3">
          <div
            className={`${!showMenu ? "hidden" : "block"
              } top-24 z-50 w-full left-0 lg:static absolute lg:block lg:w-[40%] select-none`}
          >
            <div className={`mx-2 lg:block lg:w-auto`} id="navbar-default">
              <ul className="font-medium flex flex-col p-4 lg:!p-0 mt-4 border border-gray-100 rounded-lg bg-gray-50 lg:flex-row lg:space-x-8 rtl:space-x-reverse lg:mt-0 lg:!border-0 lg:bg-white">
                {/* <li>
                  <Link
                    href="/"
                    className="block py-2 px-3 text-white bg-blue-700 rounded-sm lg:!bg-transparent lg:!text-blue-700 lg:p-0  "
                    aria-current="page"
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about"
                    className="block py-2 px-3 text-gray-900 rounded-sm hover:bg-gray-100 lg:hover:bg-transparent lg:border-0 lg:hover:text-blue-700 lg:p-0     "
                  >
                    About
                  </Link>
                </li>*/}
                <li>
                  <Link
                    href="/pricing"
                    className="block py-2 px-3 text-gray-900 rounded-sm hover:bg-gray-100 lg:hover:bg-transparent lg:border-0 lg:hover:text-blue-700 lg:p-0     "
                  >
                    List with Boardzie
                  </Link>
                </li>
                <li>
                  <Link
                    href="/creative"
                    className="block py-2 px-3 text-gray-900 rounded-sm hover:bg-gray-100 lg:hover:bg-transparent lg:border-0 lg:hover:text-blue-700 lg:p-0     "
                  >
                    Creative
                  </Link>
                </li>
                <li>
                  <Link
                    href="/drone-service"
                    className="block py-2 px-3 text-gray-900 rounded-sm hover:bg-gray-100 lg:hover:bg-transparent lg:border-0 lg:hover:text-blue-700 lg:p-0     "
                  >
                    Drone Services
                  </Link>
                </li>
                <li className="sm:hidden">
                  <AddListing renderTrigger={({ onClick }) => (<div
                    onClick={onClick}
                    className="py-2 px-3 text-gray-900 rounded-sm hover:bg-gray-100 flex items-center gap-[4px] cursor-pointer"
                  >
                    <div className="max-sm:hidden"><LuMapPinPlus className="text-[18px]" /></div>
                    <div>Add Listing</div>
                  </div>)} />
                </li>
                {!user && <li className="block ml-[16px] mt-[16px] sm:hidden">
                  <button
                    onClick={() => {
                      useModal("login", {});
                    }}
                    className="px-3 block w-auto bg-blue-800 text-white font-bold h-10 rounded-lg"
                  >
                    Get Started
                  </button>
                </li>}
                {/* {user && (
                  <li className="hidden lg:block">
                    <div className="col-auto">
                      <div className="d-flex items-center">
                        <div className="header-menu">
                          <div className="header-menu__content"></div>
                        </div>

                        <div className="row items-center x-gap-5 y-gap-20 pl-20 lg:d-none">
                          <Link href="/dashboard/messages" className="col-auto">
                            <button
                              className={`button ${
                                isRead && "animate-bounce"
                              } relative -blue-1-05 size-[50px] rounded-22 flex-center`}
                            >
                              <i className="icon-email-2 text-20"></i>
                              {isRead && (
                                <div className="w-2 relative right-0 -top-2 h-2 rounded-full bg-lime-500"></div>
                              )}
                            </button>
                          </Link>
                          <div className="col-auto">
                            <button className="button -blue-1-05 size-[50px] rounded-22 flex-center">
                              <i className="icon-notification text-20"></i>
                            </button>
                          </div>
                        </div>
                        <div className="pl-15">
                          <ProfileDropdown />
                        </div>
                      </div>
                    </div>
                  </li>
                )} */}
              </ul>
            </div>
          </div>
          {router.pathname !== '/' && <Link
            href="/"
            className="flex items-center justify-center space-x-3 lg:w-[20%] rtl:space-x-reverse"
          >
            <img
              src="/img/general/logo.png"
              className="h-12"
              alt="Boardzie Logo"
            />
          </Link>}
          <div className="lg:w-[40%]">
            <div className="flex gap-2 justify-end min-w-max">
              {user && (
                <div className="block">
                  <div className="col-auto">
                    <div className="d-flex items-center">
                      <div className="header-menu">
                        <div className="header-menu__content"></div>
                      </div>

                      <div className="row items-center x-gap-5 y-gap-20 pl-20 max-sm:hidden">
                        <div className="col-auto">
                          <AddListing renderTrigger={({ onClick }) => (
                            <CustomTooltip
                              triggerComponent={<div
                                onClick={onClick}
                                className="button -blue-1-05 size-[50px] rounded-22 flex-center max-lg:size-[40px]">
                                <LuMapPinPlus className="text-[18px]" />
                              </div>} tooltipNote={"Add Listing"} />
                          )} />
                        </div>
                        <Link href="/" className="col-auto">
                          <button
                            className={`button ${isRead && "animate-bounce"
                              } relative -blue-1-05 size-[50px] rounded-22 flex-center max-lg:size-[40px]`}
                          >
                            <i className="icon-email-2 text-20"></i>
                            {isRead && (
                              <div className="w-2 relative right-0 -top-2 h-2 rounded-full bg-lime-500"></div>
                            )}
                          </button>
                        </Link>
                        <div className="col-auto">
                          <button className="button -blue-1-05 size-[50px] rounded-22 flex-center max-lg:size-[40px]">
                            <i className="icon-notification text-20"></i>
                          </button>
                        </div>
                      </div>
                      <div className="pl-15">
                        <ProfileDropdown />
                      </div>
                    </div>
                  </div>
                </div>
              )}
              {!user && (
                <>
                  <li className="max-sm:hidden">
                    <AddListing renderTrigger={({ onClick }) => (<div
                      onClick={onClick}
                      className="px-2 flex gap-[4px] w-auto text-blue-800 font-bold h-10 rounded-lg items-center justify-center cursor-pointer max-lg:hover:bg-gray-100 max-lg:focus:!outline-none max-lg:focus:!ring-2 max-lg:focus:!ring-gray-200"
                    >
                      <div className=""><LuMapPinPlus className="text-[18px]" /></div>
                      <div>Add Listing</div>
                    </div>)} />
                  </li>
                  <li className="max-sm:hidden">
                    <button
                      onClick={() => {
                        useModal("login", {});
                      }}
                      className="px-2 block w-auto bg-blue-800 text-white font-bold h-10 rounded-lg max-lg:bg-transparent max-lg:!text-blue-800 max-lg:hover:bg-gray-100 max-lg:focus:outline-none max-lg:focus:ring-2 max-lg:focus:ring-gray-200"
                    >
                      Get Started
                    </button>
                  </li>
                </>
              )}
              <button
                onClick={() => {
                  setShowMenu(!showMenu);
                }}
                data-collapse-toggle="navbar-default"
                type="button"
                className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg lg:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200   "
                aria-controls="navbar-default"
                aria-expanded="false"
              >
                <span className="sr-only">Open main menu</span>
                <svg
                  className="w-5 h-5"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 17 14"
                >
                  <path
                    stroke="#1e40af"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M1 1h15M1 7h15M1 13h15"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* End Header */}
    </>
  );
};

export default Header1;
// import Link from "next/link";
// import { useEffect, useState } from "react";
// import MainMenu from "../MainMenu";
// import MobileMenu from "../MobileMenu";
// import CurrenctyMegaMenu from "../CurrenctyMegaMenu";
// import LanguageMegaMenu from "../LanguageMegaMenu";
// import { useTranslation } from "react-i18next";
// const Header1 = () => {
//   const [navbar, setNavbar] = useState(true);
//   const {t} = useTranslation()
//   const changeBackground = () => {
//     if (window.scrollY >= 10) {
//       setNavbar(true);
//     } else {
//       setNavbar(false);
//     }
//   };

//   useEffect(() => {
//     window.addEventListener("scroll", changeBackground);
//   }, []);

//   return (
//     <>
//       <header className={`header bg-white ${navbar ? " is-sticky" : ""}`}>
//         <div className="header__container container">
//           <div className="row justify-between items-center">
//             <div className="col-auto">
//               <div className="d-flex items-center">
//                 <Link href="/" className="header-logo mr-20">
//                 {/* <div className="text-dark-1 font-bold text-xl" style={{fontWeight:'800',fontSize:'30px'}}>Boardzie</div> */}
//                   <img src="/img/general/logo.png" alt="logo icon" />
//                   {/* <img src="/img/general/logo-dark.svg" alt="logo icon" /> */}
//                 </Link>
//                 {/* End logo */}
//               </div>
//               {/* End d-flex */}
//             </div>
//             {/* End col */}

//             <div className="col-auto">
//               <div className="d-flex items-center">

//                 {/* End header-menu */}

//                 {/* Start btn-group */} <LanguageMegaMenu textclassName="text-blue-700" />
//                 <div className="d-flex items-center ml-20 is-menu-opened-hide lg:d-none">
//                 <div className="row x-gap-20 items-center ">
//                   <CurrenctyMegaMenu textclassName="text-blue-700" />
//                   {/* End Megamenu for Currencty */}

//                   {/* Start vertical devider*/}
//                   <div className="col-auto">
//                     <div className="w-1 h-20 bg-white-20" />
//                   </div>
//                   {/* End vertical devider*/}

//                   {/* End Megamenu for Language */}
//                 </div>
//                   <Link
//                   target="_blank"
//                     href="https://customer.cartrawler.com/"
//                     rel="nofollow"
//                     className="button px-30 fw-400 text-14 border-2 text-white border-white bg-blue-800 py-3 ml-20"
//                   >
//                    {t('Register')}
//                   </Link>
//                 </div>
//                 {/* End btn-group */}

//                 {/* Start mobile menu icon */}
//                 {/* <div className="hidden xl:flex x-gap-20 items-center pl-30 text-white">
//                   <div>
//                     <Link
//                       href="/others-pages/login"
//                       className="d-flex items-center icon-user text-inherit"
//                     />
//                   </div>
//                   <div>
//                     <button
//                       className=" items-center icon-menu d-none text-inherit text-20"
//                       data-bs-toggle="offcanvas"
//                       aria-controls="mobile-sidebar_menu"
//                       data-bs-target="#mobile-sidebar_menu"
//                     />

//                     <div
//                       className="offcanvas offcanvas-start  mobile_menu-contnet"
//                       tabIndex="-1"
//                       id="mobile-sidebar_menu"
//                       aria-labelledby="offcanvasMenuLabel"
//                       data-bs-scroll="true"
//                     >
//                       <MobileMenu />
//                     </div>
//                   </div>
//                 </div> */}
//                       {/* End MobileMenu */}
//                 {/* End mobile menu icon */}
//               </div>
//             </div>
//             {/* End col-auto */}
//           </div>
//           {/* End .row */}
//         </div>
//         {/* End header_container */}
//       </header>
//       {/* End Header */}
//     </>
//   );
// };

// export default Header1;
