import dynamic from "next/dynamic";
import Seo from "../../common/Seo";
import Header6 from "../../header/header-6";
import Hero6 from "../../hero/hero-6";
import { useTranslation } from "react-i18next";
import { useRouter } from "next/router";
import Head from "next/head";
import PopularDestinations from "./PopularDestinations";
import Footer5 from "../../footer/footer-5";
import BlockGuide from "./BlockGuide";
import Faq from "./Faq";
import Destinations from "./Destinations";
import Testimonials from "./Testimonial";
import Surroundings from "./Surroundings_Homepage";
import { useEffect } from "react";

const Home_6 = ({ result }) => {
  const { t, i18n } = useTranslation()
  const { locale } = useRouter();

  return (
    <>
    <Head><meta name="description" content={t('homepage_front_heading')}/></Head>
      <Seo pageTitle={t('homepage_front_heading')} />
      <Header6 />
      <Hero6 />

      <section className="layout-pb-md layout-pt-md" data-aos="fade-up">
        <div className="container">
          <div className="row y-gap-20 justify-between  items-end">
            <div className="col-auto">
              <div className="sectionTitle -md">
                {/* <h2 className="sectionTitle__title">{t('Popular_Destinations')}</h2> */}
                <h2 className="sectionTitle__title font-semibold">Billboards in my City </h2>
              </div>
            </div>
          </div>
          <div className="relative pt-40 sm:pt-20">
            <PopularDestinations />
          </div>
        </div>
      </section>
      {/* <section className="layout-pt-md layout-pb-md bg-light-2">
        <div className="container">
          <div className="row y-gap-30">
            <BlockGuide />
          </div>
        </div>
      </section>
      <section className="pt-40">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <h3 className="text-22 fw-500">{t('Nearby_Car_Rentals')}</h3>
            </div>
          </div>
          <div className="row x-gap-2 y-gap-2 pt-20">
            <Surroundings result={result} />
          </div>
        </div>
      </section> */}
      {/* <section className="section-bg layout-pt-md layout-pb-lg">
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
          <div className="relative mt-80 md:mt-40  position-relative">
            <Testimonials />
          </div>
          <div className="row y-gap-30 items-center pt-40 sm:pt-20">
            <div className="col-xl-4">
            </div>
            <div className="col-xl-8">
              <div className="row y-gap-30 justify-between items-center">
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="layout-pt-md layout-pb-md">
        <div className="container">
          <div className="row y-gap-20">
            <div className="col-lg-4">
              <h2 className="text-30 fw-500">
                {t('FAQs_about')}
                <br />
              </h2>
            </div>
            <div className="col-lg-8">
              <div className="accordion -simple row y-gap-20 js-accordion">
                <Faq />
              </div>
            </div>
          </div>
        </div>
  </section> */}
      <section className="layout-pt-md layout-pb-lg bg-light-2 ">
        <div className="container">
          <div className="row ">
            <div className="col-auto">
              <div className="sectionTitle -md">
                <h2 className="sectionTitle__title"> {t('destination_we_love')}</h2>
              </div>
            </div>
          </div>
          <div className="tabs -pills  pt-40 js-tabs">
            <Destinations data={result} />
          </div>
        </div>
      </section>
      <Footer5 />
    </>
  );
};

export default dynamic(() => Promise.resolve(Home_6), { ssr: false });  