import Link from "next/link";
import footerDataContent from "../../../data/footerContent";

const FooterContent = () => {
  return (
    <>
      {footerDataContent.map((item) => (
        <div className="" key={item.id}>
          <h5 className="text-16 fw-500 mb-10">{item.title}</h5>
          <div className="d-flex x-gap-10 y-gap-10 flex-col lg:flex-row">
            {item.menuList.map((menu, i) => (
              <Link href={menu.routerPath} key={i}>
                {menu.name}
              </Link>
            ))}
          </div>
        </div>
      ))}
    </>
  );
};

export default FooterContent;
