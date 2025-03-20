import dynamic from "next/dynamic";
import Seo from "../components/common/Seo";
import DefaultHeader from "../components/header/header-6";
import DefaultFooter from "../components/footer/footer-5";
import Counter from "../components/counter/Counter";
import Block1 from "../components/creative/Block1";
import Image from "next/image";

import { useTranslation } from "react-i18next";
const About = () => {
  const { t } = useTranslation();
  return (
    <>
      <Seo pageTitle="About" />
      {/* header top margin */}

      <DefaultHeader />

      <section className="layout-pt-md layout-pb-lg">
        <div className="container">
          <div className="row y-gap-30 justify-between items-center">
            <Block1 />
          </div>
        </div>
      </section>

      <section className="pt-60">
        <div className="container">
          <div className="border-bottom-light pb-40">
            <div className="row y-gap-30 justify-center text-center">
              <Counter />
            </div>
          </div>
        </div>
      </section>

            <section className="section-bg layout-pt-lg layout-pb-lg">
              <div className="section-bg__item col-12">
                <Image
                  width={1920}
                  height={400}
                  src="/img/general/about_bg_img.jpg"
                  alt="image"
                  priority
                />
                <div className="absolute inset-0 bg-black opacity-50"></div>
              </div>
              {/* End section-bg__item */}
      
              <div className="container">
                <div className="row justify-center text-center">
                  <div className="col-xl-6 col-lg-8 col-md-10">
                    <h1 className="text-40 md:text-25 fw-600 text-white">
                    Looking to make an impact?
                    </h1>
                    <div className="text-white mt-15">
                    Your trusted billboard advertising partner.
                    </div>
                  </div>
                </div>
              </div>
              {/* End .container */}
            </section>

      <DefaultFooter />
    </>
  );
};

export default dynamic(() => Promise.resolve(About), { ssr: false });
