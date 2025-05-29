import Link from "next/link";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useMainContext } from "../../context/MainContext";
import ProfileDropdown from "./ProfileDropdown";
import { useRouter } from "next/router";
import { useAuth } from "../../context/AuthContext";
import MobileMenu from "../MobileMenu";
import { LuMapPinPlus } from "react-icons/lu";
import AddListing from "../../Buttons/AddListing";
import CustomTooltip from "../../ui/Tooltip/CustomTooltip";
import LocationSelector from "@/components/common/LocationSelector";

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
        <div className="relative flex md:flex-wrap items-center justify-between mx-auto p-3">
          <button
            onClick={() => {
              setShowMenu(!showMenu);
            }}
            data-collapse-toggle="navbar-default"
            type="button"
            className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200   "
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
          <div
            className={`${
              !showMenu ? "translate-x-[-100%]" : "translate-x-0"
            } top-20 z-50 w-[400px] h-[calc(100vh-5rem)] left-0 absolute transition-transform duration-300 ease-out select-none bg-white shadow-[0px_5px_5px_0px_#00000054] max-mobile:w-screen max-mobile:shadow-none`}
          >
            <div className={`h-full`} id="navbar-default">
              <ul className="font-medium flex flex-col p-4 h-full rtl:space-x-reverse ">
                {/* <li>
                  <Link
                    href="/"
                    className="block py-2 px-3 text-white bg-blue-700 rounded-sm lg:!bg-transparent lg:!text-blue-700 lg:p-0  "
                    aria-current="page"
                  >
                    Home
                  </Link>
                </li> */}
                <li>
                  <Link
                    href="/about"
                    className="block py-[10px] px-[20px] text-gray-900 rounded-sm hover:bg-gray-100 hover:text-blue-700"
                  >
                    About
                  </Link>
                </li>
                <li>
                  <Link
                    href="/pricing"
                    className="block py-[10px] px-[20px] text-gray-900 rounded-sm hover:bg-gray-100 hover:text-blue-700"
                  >
                    List with Boardzie
                  </Link>
                </li>
                <li>
                  <Link
                    href="/drone-service"
                    className="block py-[10px] px-[20px] text-gray-900 rounded-sm hover:bg-gray-100 hover:text-blue-700"
                  >
                    Drone Services
                  </Link>
                </li>
                <li>
                  <Link
                    href="/creative"
                    className="block py-[10px] px-[20px] text-gray-900 rounded-sm hover:bg-gray-100 hover:text-blue-700"
                  >
                    Creative
                  </Link>
                </li>
                <li className="">
                  <AddListing
                    renderTrigger={({ onClick }) => (
                      <div
                        onClick={onClick}
                        className="py-[10px] px-[20px] text-gray-900 rounded-sm hover:bg-gray-100 hover:text-blue-700 flex items-center gap-[4px] cursor-pointer"
                      >
                        <div>Add Listing</div>
                      </div>
                    )}
                  />
                </li>
                {!user && (
                  <li className="block ml-[16px] mt-[16px] sm:hidden">
                    <button
                      onClick={() => {
                        useModal("login", {});
                      }}
                      className="px-3 block w-auto bg-blue-800 text-white font-bold h-10 rounded-lg"
                    >
                      Login/Register
                    </button>
                  </li>
                )}
              </ul>
            </div>
          </div>
          {router.pathname !== "/" && (
            <Link
              href="/"
              className=" items-center hidden md:flex justify-center space-x-3 lg:w-[20%] rtl:space-x-reverse"
            >
              <img
                src="/img/general/new-logo.png"
                className="h-8"
                alt="Boardzie Logo"
              />
            </Link>
          )}
          {router.pathname !== "/" && (
            <>
              <LocationSelector
                isSearchPage={true}
                setRemoveBoundaries={() => {}}
                className={
                  "border text-sm md:hidden !w-full rounded-[4px] bg-white max-w-[900px] max-mobile:min-h-[40px] max-mobile:max-h-[40px]"
                }
              />
              {!user && (
                <button
                  onClick={() => {
                    useModal("login", {});
                  }}
                  className="px-3 block md:hidden w-auto min-w-max text-blue-800 bg-white font-bold h-10 rounded-lg"
                >
                  Sign In
                </button>
              )}
            </>
          )}
          <div className="">
            <div className="flex gap-2 justify-end min-w-max">
              {user && (
                <div className="block">
                  <div className="col-auto">
                    <div className="d-flex items-center">
                      <div className="header-menu">
                        <div className="header-menu__content"></div>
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
                    <button
                      onClick={() => {
                        useModal("login", {});
                      }}
                      className="px-2 block w-auto bg-blue-800 text-white font-bold h-10 rounded-lg"
                    >
                      Login/Register
                    </button>
                  </li>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* End Header */}
    </>
  );
};

export default Header1;
