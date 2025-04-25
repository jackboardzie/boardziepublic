import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import { isActiveLink } from "../../../utils/linkActiveChecker";
import { useLogout } from "../../../hooks/useLogout"
import { useAuth } from "../../../components/context/AuthContext";
const Sidebar = () => {
  const router = useRouter();
  const { setAuthUser, user } = useAuth();


  const sidebarContent = [
    {
      id: 1,
      icon: "/img/dashboard/sidebar/compass.svg",
      name: "Home",
      routePath: "/",
    },
    {
      id: 2,
      icon: "/img/dashboard/sidebar/booking.svg",
      name: "My Listings",
      routePath: "/dashboard/my-listings",
    },
    {
      id: 3,
      icon: "/img/dashboard/sidebar/booking.svg",
      name: "Liked Billboards",
      routePath: "/dashboard/db-wishlist",
    },
    {
      id: 4,
      icon: "/img/dashboard/sidebar/gear.svg",
      name: " Settings",
      routePath: "/dashboard/profile",
    },
    {
      id: 5,
      icon: "/img/dashboard/sidebar/log-out.svg",
      name: " Logout",
      function: useLogout
    },
  ];
  return (
    <div className="sidebar -dashboard">
      {sidebarContent.map((item) => {
        if (user?.userType === "advertiser" && item.name === "My Listings") {
          return null;
        }
        return (
          <div className="sidebar__item" key={item.id} >
            <div
              className={`${isActiveLink(item.routePath, router.asPath) ? "-is-active" : ""
                } sidebar__button `}
            >
              {item.routePath && <Link
                href={item.routePath}
                className="d-flex items-center text-15 lh-1 fw-500"
              >
                <Image
                  width={20}
                  height={20}
                  src={item.icon}
                  alt="image"
                  className="mr-15"
                />
                {item.name}
              </Link>}
              {item.function && <button
                onClick={() => { item.function(setAuthUser) }}
                className="d-flex items-center text-15 lh-1 fw-500"
              >
                <Image
                  width={20}
                  height={20}
                  src={item.icon}
                  alt="image"
                  className="mr-15"
                />
                {item.name}
              </button>}
            </div>
          </div>
        )
      })}
    </div >
  );
};

export default Sidebar;
