import dynamic from "next/dynamic";
import CallToActions from "../components/common/CallToActions";
import Seo from "../components/common/Seo";
import DefaultHeader from "../components/header/header-6";
import DefaultFooter from "../components/footer/footer-5";
import WhyChoose from "../components/home/home-6/BlockGuide";
import Block1 from "../components/drone-servcie/Block1";
import Image from "next/image";
import Counter from "../components/counter/Counter";
import Team1 from "../components/team/Team1";
import Testimonial from "../components/home/home-6/Testimonial";
import Counter2 from "../components/counter/Counter2";
import Brand from "../components/brand/Brand";
import { useTranslation } from "react-i18next";
const About = () => {
    const { t} = useTranslation()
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
      {/* <section className="pt-60">
        <div className="container">
          <div className="border-bottom-light pb-40">
            <div className="row y-gap-30 justify-center text-center">
              <Counter />
            </div>
          </div>
        </div>
      </section> */}
      {/* End counter Section */}

      {/*<section className="layout-pt-lg layout-pb-lg">
        <div className="container">
          <div className="row y-gap-20 justify-between items-end">
            <div className="col-auto">
              <div className="sectionTitle -md">
                <h2 className="sectionTitle__title">Our Team</h2>
                <p className=" sectionTitle__text mt-5 sm:mt-0">
                  Lorem ipsum dolor sit amet
                </p>
              </div>
            </div>
          </div>
          <div className=" pt-40 js-section-slider">
            <div className="item_gap-x30">
              <Team1 />
            </div>
          </div>
        </div>
      </section> */}
      {/* End team section */}

      {/* <section className="section-bg layout-pt-lg layout-pb-lg">
        <div className="section-bg__item -mx-20 bg-light-2" />
        <div className="container">
          <div className="row justify-center text-center">
            <div className="col-auto">
              <div className="sectionTitle -md">
                <h2 className="sectionTitle__title">
                {t('Overheard_from_Travelers')}
                </h2>
                <p className=" sectionTitle__text mt-5 sm:mt-0">
                {t('special_offers_1')}
                </p>
              </div>
            </div>
          </div>

          <div className="overflow-hidden pt-80 js-section-slider">
            <div className="item_gap-x30">
              <Testimonial />
            </div>
          </div>

          <div className="row y-gap-30 items-center pt-40 sm:pt-20">
            <div className="col-xl-4">
              <Counter2 />
            </div>

            <div className="col-xl-8">
              <div className="row y-gap-30 justify-between items-center">
                <Brand />
              </div>
            </div>
          </div>
        </div>
      </section> */}
      {/* End testimonial section */}

      {/* <CallToActions /> */}
      {/* End Call To Actions Section */}

      <DefaultFooter />
      {/* End Call To Actions Section */}
    </>
  );
};

export default dynamic(() => Promise.resolve(About), { ssr: false });
