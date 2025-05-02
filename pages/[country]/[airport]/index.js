import dynamic from "next/dynamic";
import DefaultHeader from "../../../components/header/header-6";
import Faq from "../../../components/home/home-6/Faq";
import Head from "next/head";
import Footer5 from "../../../components/footer/footer-5";
import BlockGuide from "../../../components/home/home-6/BlockGuide";
import Surroundings from "../../../components/home/home-6/Surroundings_Homepage";
import axios from "axios";
import Travellers from "../../../components/home/home-6/PopularDestinations";
import LocationTopBar from "../../../components/common/LocationTopBar";
import Banner from "../../../components/home/home-6/components/Banner";
import IntroTown from "../../../components/home/home-6/components/IntroTown";
import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import NotFound from "../../../components/common/NotFound";
import Top_cars_in_area from "../../../components/home/home-6/Top_cars_in_area";
import Top_companies_in_area from "../../../components/home/home-6/Top_companies_in_area";
import GroupData from "../../../components/common/Groupdata";
import { useTranslation } from "react-i18next";
import { modifiedPara, customizeAirport } from "../../../utils";


const Destinations = ({ isFind, data }) => {
  // const {i18n} = useTranslation()
  const [herodata, setData] = useState({ country: data?.country?.name, airport: data?.name, companiesNum: data?.country.length })
  const router = useRouter()
  const { locales } = useRouter()
  const { i18n, t } = useTranslation()

  return (
    <>
      <Head>

        <title>{modifiedPara(data?.head?.title, data?.country?.name, data?.name, data?.bname) || `${t('Car_Rental_at')} at ${customizeAirport(data?.name)}, ${data?.country?.name} | Boardzie`}</title>
        {/* <meta name="description" content={`${t('Car_Rental_at')} at ${customizeAirport(data?.name)}, ${data?.country?.name} | Boardzie`}/> */}
        <meta name="description" content={modifiedPara(data?.head?.description, data?.country?.name, data?.name, data?.bname) || `${t('best_car_rent')} ${customizeAirport(data?.name)} ${customizeAirport(data?.country?.name)} ${t('with_top_car')} ${customizeAirport(data?.name)}. ${t('book_now_with')} Boardzie.com`} />

        {/* {locales?.map((el) => {
        return <link rel="alternate" hrefLang={el} href={`https://www.boardzie.com/${el!=='en'?el+'/':''}${data?.country?.name}/${data?.name}`} />
      })} */}
      </Head>
      {/* <div className="header-margin"></div> */}
      <DefaultHeader />
      {!!isFind && <div>
        <section className="">
          <div className="">
            <div className="row">
              <Banner heading={modifiedPara(data?.head?.h1, data?.country?.name, data?.name, data?.bname)} />
            </div>
            <LocationTopBar country={data?.country?.name} airport={data?.name} />
            {/* End .row */}

            <div className="row x-gap-20 y-gap-20 items-center px-2 lg:px-10 pt-20 item_gap-x10">
            </div>
            <div className="container y-gap-20 pt-40 px-2 lg:px-10">
              <IntroTown cn={data?.country?.name || data?.name} ap={data?.country?.name ? (data.name) : null} bn={data?.bname} data={data?.para} />
            </div>

            <div className="mt-30 border-top-light" />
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

        {data?.brands?.length > 0 && <section className=" layout-pb-md">
          <div className="container">
            <div className="row y-gap-20 justify-between items-end">
              <div className="col-auto">
                <div className="sectionTitle -md">
                  <h2 className="sectionTitle__title">
                    {t('Most_Popular_Car_Rental_in')} {customizeAirport(data?.name)}
                  </h2>
                </div>
              </div>
              <div className="col-auto">
                <div className="d-flex x-gap-15 items-center justify-center pt-40 sm:pt-20">
                  <div className="col-auto">
                    <button className="d-flex items-center text-24 arrow-left-hover js-places-prev">
                      <i className="icon icon-arrow-left" />
                    </button>
                  </div>
                  <div className="col-auto">
                    <div className="pagination -dots text-border js-places-pag" />
                  </div>
                  <div className="col-auto">
                    <button className="d-flex items-center text-24 arrow-right-hover js-places-next">
                      <i className="icon icon-arrow-right" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <Top_cars_in_area data={data?.brands} />
          </div>
        </section>}

        {data?.companies?.length > 0 && <section className=" layout-pb-md">
          <div className="container">
            <div className="row y-gap-30 pt-40 sm:pt-20">
              <div className="px-5">
                <div className="row y-gap-20 mt-5 px-5 justify-between items-end">
                  <div className="col-auto">
                    <div className="sectionTitle -md">
                      <h2 className="sectionTitle__title">{t('Top')} {data?.companies?.length} {t('Car_Rental_Companies_Executing_in')} {customizeAirport(data.name)}</h2>
                    </div>
                  </div>
                </div>
              </div>
              <Top_companies_in_area data={data?.companies} />
            </div>
          </div>
        </section>}

        {data?.groups?.length > 0 &&
          <section className=" layout-pb-md">
            <div className="container">
              <div className="row y-gap-30 pt-40 sm:pt-20">
                <div className="px-5">
                  <div className="row y-gap-20 mt-5 md:px-5 justify-between items-end">
                    <div className="col-auto">
                      <div className="sectionTitle -md">
                        <h2 className="sectionTitle__title">{t("Popular_Car_Rental_Groups")}</h2>
                      </div>
                    </div>
                  </div>
                </div>
                <GroupData data={data?.groups} />
              </div>
            </div>
          </section>
        }

        {data?.underage?.length > 0 &&
          <section className=" layout-pb-md">
            <div className="container">
              <div className="row y-gap-30 pt-40 sm:pt-20">
                <div className="px-5">
                  <div className="row y-gap-20 mt-5 md:px-5 justify-between items-end">
                    <div className="col-auto">
                      <div className="sectionTitle -md">
                        <h2 className="sectionTitle__title">{"Underage "}{t("Most_Popular_Car_Rental_in")} {customizeAirport(data?.name)}</h2>
                      </div>
                    </div>
                  </div>
                </div>
                <GroupData data={data?.underage} />
              </div>
            </div>
          </section>
        }



        <section className=" layout-pb-md">
          <div className="container">
            <div className="row y-gap-20 justify-between items-end">
              <div className="col-auto">
                <div className="sectionTitle -md">
                  <h2 className="sectionTitle__title">
                    {t('Main_Destinations')}
                  </h2>
                </div>
              </div>
              <div className="col-auto">
                <div className="d-flex x-gap-15 items-center justify-center pt-40 sm:pt-20">
                  <div className="col-auto">
                    <button className="d-flex items-center text-24 arrow-left-hover js-places-prev">
                      <i className="icon icon-arrow-left" />
                    </button>
                  </div>
                  <div className="col-auto">
                    <div className="pagination -dots text-border js-places-pag" />
                  </div>
                  <div className="col-auto">
                    <button className="d-flex items-center text-24 arrow-right-hover js-places-next">
                      <i className="icon icon-arrow-right" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <Travellers />
          </div>
        </section>

        <section className="pt-40">
          <div className="container">
            <div className="row">
              <div className="col-12">
                <h3 className="text-22 fw-500">{t('Nearby_Car_Rentals')}</h3>
              </div>
            </div>

            <div className="row x-gap-50 y-gap-30 pt-20">
              <Surroundings result={data?.result} countryName={data?.country?.name} />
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
              {/* End .col-lg-8 */}
            </div>
            {/* End .row */}
          </div>
          {/* End .container */}
        </section>
        {/* End Faq Section */}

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
export async function getServerSideProps(context) {
  let query = context.query
  let isFind = false
  let data = null
  // let lang = query.langs
  const { locale } = context;

  if (query.country && query.airport) {
    try {
      // let getNearLocationsUrl = `${process.env.NEXT_PUBLIC_SERVER_URL}/api/v1/links/getRandom?${process.env.NEXT_PUBLIC_PERPAGE}`
      // let res = await axios.get(getNearLocationsUrl)
      // res = res.data
      let url = `${process.env.NEXT_PUBLIC_SERVER_URL}/api/v1/links/getAirports?name=${query.airport}&parentCountryName=${query.country}&lang=${locale}`
      let result = await axios.get(url)
      result = result.data
      data = result.data || null
      if (result.status === 'success') {
        isFind = true
        // data.result = res
      }
    } catch (err) {
      isFind = false
      // 
    }
  }

  return {
    props: {
      isFind,
      data,
      // lang
    },
    // fallback:false
  }
}
export default dynamic(() => Promise.resolve(Destinations), { ssr: false });
