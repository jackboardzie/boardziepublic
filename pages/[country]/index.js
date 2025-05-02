import dynamic from "next/dynamic";
import CallToActions from "../../components/common/CallToActions";
import Seo from "../../components/common/Seo";
import DefaultHeader from "../../components/header/header-6";
import DefaultFooter from "../../components/footer/default";
import TopDestinations2 from "../../components/destinations/TopDestinations2";
import Faq from "../../components/home/home-6/Faq";
import Link from "next/link";
import BlockGuide from "../../components/home/home-6/BlockGuide_2";
import Surroundings from "../../components/home/home-6/Surroundings_Homepage";
import axios from "axios";
// import popularRoutes from "../../components/home/home-3/"
import LocationTopBar from "../../components/common/LocationTopBar";
import Banner from "../../components/home/home-6/components/Banner";
import Categories from "../../components/home/home-6/components/Categories";
import IntroTown from "../../components/home/home-6/components/IntroTown";
import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import NotFound from "../../components/common/NotFound";
import Top_cars_in_area from "../../components/home/home-6/Top_cars_in_area";
import Top_companies_in_area from "../../components/home/home-6/Top_companies_in_area";
import GroupData from "../../components/common/Groupdata";
import { useTranslation } from "react-i18next";
import Footer5 from "../../components/footer/footer-5";
import Head from "next/head";
// import Surroundings from "../../components/hotel-single/Surroundings";
import { modifiedPara, customizeAirport } from "../../utils";

const Destinations = ({ isFind, data }) => {
  const [herodata, setData] = useState({ airport: data?.name, companiesNum: data?.companies.length })
  const { i18n, t } = useTranslation()
  const router = useRouter()
  const { locales } = useRouter()

  useEffect(() => {
    console.log('The Main Data is **',data)
    const routerQuery = router.locales
  }, [])

  useEffect(() => {
    const lang = router.locale
    const routerQuery = router.locales
    if (routerQuery.includes(lang)) {
      const htmlTag = document.querySelector('html');
      htmlTag.lang = lang
      i18n.changeLanguage(lang)
    }
  }, [])

  return (
    <>
      <Head>
        <title>{modifiedPara(data?.head?.title, data?.name, data?.name, data?.bname) || `${t('Car_Rental_at')} at ${customizeAirport(data?.name)}, ${data?.country?.name} | Boardzie`}</title>
        <meta name="description" content={modifiedPara(data?.head?.description, data?.name, data?.name, data?.bname) || `${t('best_car_rent')} ${customizeAirport(data?.name)} ${data?.country?.name ? (customizeAirport(data?.country?.name)) : ""} ${t('with_top_car')} ${customizeAirport(data?.name)}. ${t('book_now_with')} Boardzie.com`} />

        {locales?.map((el) => {
          return <link rel="alternate" hrefLang={el} href={`https://www.boardzie.com/${el !== 'en' ? el + '/' : ''}${data?.name}`} />
        })}
      </Head>
      {/* <Seo pageTitle={`${t('Car_Rental_at')} ${data?.name}`} /> */}
      {/* <div className="header-margin"></div> */}
      <DefaultHeader />
      {!!isFind && <div>
        <section className="">
          <div className="">
            <div className="row">
              <Banner data={herodata} heading={modifiedPara(data?.head?.h1, data?.name, data?.name, data?.bname)} />
            </div>
            <LocationTopBar country={data?.name} />
            <div className="row x-gap-20 y-gap-20 px-2 lg:px-10 items-center pt-20 item_gap-x10"></div>
            <div className="container y-gap-20 pt-40 px-2 lg:px-10"><IntroTown cn={data?.country?.name || data?.name} ap={data?.country?.name ? (data.name) : null} bn={data?.bname} data={data?.para} /></div>
            <div className="mt-30 border-top-light" /></div>
        </section>


        <section className=" layout-pb-md">
          <div className="container">
            <div className="row y-gap-20 justify-between items-end">
              <div className="col-auto">
                <div className="sectionTitle -md">
                  <h2 className="sectionTitle__title">
                    {t('Most_Popular_Car_Rental_in')}  {data?.name}
                  </h2>

                </div>
              </div>
              {/* End .col */}

              <div className="col-auto">
                <div className="d-flex x-gap-15 items-center justify-center pt-40 sm:pt-20">
                  <div className="col-auto">
                    <button className="d-flex items-center text-24 arrow-left-hover js-places-prev">
                      <i className="icon icon-arrow-left" />
                    </button>
                  </div>
                  {/* End prev */}

                  <div className="col-auto">
                    <div className="pagination -dots text-border js-places-pag" />
                  </div>
                  {/* End pagination */}

                  <div className="col-auto">
                    <button className="d-flex items-center text-24 arrow-right-hover js-places-next">
                      <i className="icon icon-arrow-right" />
                    </button>
                  </div>
                  {/* End Next */}
                </div>
              </div>
              {/* End .col for navigation and pagination */}
            </div>
            <Top_cars_in_area mode={"country"} data={data?.brands} />
          </div>
        </section>


        <section className="layout-pt-md layout-pb-md bg-light-2">
          <div className="container">
            <h2 className="sectionTitle__title pb-10 text-center">{t('Why_Choose_Us')}</h2>
            <div className="mt-10" />
            <div className="row y-gap-30">
              <BlockGuide />
            </div>
          </div>
        </section>

        {(!!data?.companies && data?.companies?.length > 0) && <section className=" layout-pb-md">
          <div className="container">
            <div className="row y-gap-30 pt-40 sm:pt-20">
              <div className="px-5">
                <div className="row y-gap-20 mt-5 px-5 justify-between items-end">
                  <div className="col-auto">
                    <div className="sectionTitle -md">
                      <h2 className="sectionTitle__title">{t('Top')} {data?.companies?.length} {t('Car_Rental_Companies_Executing_in')}  {data.name}</h2>
                    </div>
                  </div>
                </div>
              </div>
              <Top_companies_in_area mode={'country'} data={data?.companies} />
            </div>
          </div>
        </section>}
        {data?.groups?.length > 0 && <section className=" layout-pb-md">
          <div className="container">
            <div className="row y-gap-30 pt-40 sm:pt-20">
              <div className="px-5">
                <div className="row y-gap-20 mt-5 px-5 justify-between items-end">
                  <div className="col-auto">
                    <div className="sectionTitle -md">
                      <h2 className="sectionTitle__title">{t("Popular_Car_Rental_Groups")}</h2>
                    </div>
                  </div>
                </div>
              </div>

              <GroupData mode={'country'} data={data?.groups} />

            </div>
          </div>
        </section>
        }

        {data?.underage?.length > 0 && <section className=" layout-pb-md">
          <div className="container">
            <div className="row y-gap-30 pt-40 sm:pt-20">
              <div className="px-5">
                <div className="row y-gap-20 mt-5 px-5 justify-between items-end">
                  <div className="col-auto">
                    <div className="sectionTitle -md">
                      <h2 className="sectionTitle__title">{"Underage "} {t("Most_Popular_Car_Rental_in")} {customizeAirport(data?.name)}</h2>
                    </div>
                  </div>
                </div>
              </div>
              <GroupData mode={'country'} data={data?.underage} />
            </div>
          </div>
        </section>
        }



        <section className="pt-40">
          <div className="container">
            <div className="row">
              <div className="col-12">
                <h3 className="text-22 fw-500">{t('Nearby_Car_Rentals')}</h3>
              </div>
            </div>

            <div className="row x-gap-50 y-gap-30 pt-20">
              <Surroundings countryName={data?.name} />
            </div>
          </div>
        </section>


        {/* End testimonial Section */}

        <section className="layout-pt-md layout-pb-md">
          <div className="container">
            <div className="row y-gap-20">
              <div className="col-lg-4">
                <h2 className="text-30 fw-500">
                  {t('FAQs_about')}
                  {/* <br /> */}
                  {/* London */}
                </h2>
              </div>
              {/* End .col */}

              <div className="col-lg-8">
                <div className="accordion -simple row y-gap-20 js-accordion">
                  <Faq />
                </div>
              </div>
              {/* End .col-lg-8 */}
            </div>
            {/* End .row */}
          </div>
          {/* End .container */}
        </section>
        {/* End Faq Section */}

        {/* <section className="layout-pt-md layout-pb-lg">
          <div className="container">
            <div className="row y-gap-20">
              <div className="col-auto">
                <div className="sectionTitle -md">
                  <h2 className="sectionTitle__title">
                    Destinations near London
                  </h2>
                  <p className=" sectionTitle__text mt-5 sm:mt-0">
                    These popular destinations have a lot to offer
                  </p>
                </div>
              </div>
            </div>
            <div className="pt-40 relative">
              <TopDestinations2 />
            </div>
          </div>
        </section> */}
      </div>
      }
      {
        !!!isFind && <div><NotFound /></div>
      }
      {/* <CallToActions /> */}
      <Footer5 />
    </>
  );
};
// export async function getServerSideProps(context) {
//   let query = context.query
//   let { locale } = context
//   let isFind = false
//   let data = null
//   if (query.country) {
//     try {

//       // 
//       // let getNearLocationsUrl = `${process.env.NEXT_PUBLIC_SERVER_URL}/api/v1/links/getRandom?countryName=${query.country}&limit=${process.env.NEXT_PUBLIC_PERPAGE}`
//       // let res = await axios.get(getNearLocationsUrl)
//       // res = res.data

//       let url = `${process.env.NEXT_PUBLIC_SERVER_URL}/api/v1/links/getCountry?name=${query.country}&lang=${locale}`
//       let result = await axios.get(url)
//       result = result.data

//       data = result.data || null
//       if (result.status === 'success') {
//         isFind = true
//         // data.result = res
//       }
//     } catch (err) {
//       isFind = false


//     }
//   }
//   return {
//     props: {
//       isFind,
//       data
//     },
//     // fallback:false
//   }
// }
export default dynamic(() => Promise.resolve(Destinations), { ssr: false });
