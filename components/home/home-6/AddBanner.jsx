import Image from "next/image";
import Link from "next/link";
import { useTranslation } from "react-i18next";

const AddBanner = () => {
  const {t} = useTranslation()
  const addContent = [
    {
      id: 1,
      img: "/img/features/1.png",
      title: 'special_offers_1',
      meta: "",
      routerPath: "/",
      delayAnimation: "100",
    },
    {
      id: 2,
      img: "/img/features/2.png",
      title:'special_offers_2',
      meta: "",
      routerPath: "/",
      delayAnimation: "200",
    },
    {
      id: 3,
      img: "/img/features/3.png",
      title: "special_offers_3",
      meta: "",
      routerPath: "/",
      delayAnimation: "300",
    },
  ];

  return (
    <>
      {addContent.map((item) => (
        <div
          className="col-lg-4 col-sm-6"
          data-aos="fade"
          data-aos-delay={item.delayAnimation}
          key={item.id}
        >
          <div className="ctaCard -type-1 rounded-4 -no-overlay">
            <div className="ctaCard__image ratio ratio-41:35">
              <Image
                width={410}
                height={455}
                className="js-lazy img-ratio"
                src={item.img}
                alt="image"
              />
            </div>
            <div className="ctaCard__content py-50 px-50 xl:py-30 xl:px-30">
              {item.meta ? (
                <>
                  <div className="text-15 fw-500 text-white mb-10">
                    Enjoy Summer Deals
                  </div>
                </>
              ) : (
                ""
              )}

              <h4 className="text-30 xl:text-24 text-white">{t(item.title)}</h4>
              <div className="d-flex mt-30">
                <Link
                  href={item.routerPath}
                  className="button py-15 -blue-1 -min-180 bg-white text-dark-1"
                >
                  {t('Experiences')}
                </Link>
              </div>
            </div>
          </div>
        </div>
      ))}
    </>
  );
};

export default AddBanner;
