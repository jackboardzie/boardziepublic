import Seo from "../../../components/common/Seo";
import DefaultHeader from "../../../components/header/header-6";
import Footer5 from "../../../components/footer/footer-5";
import Faq from "../../../components/home/home-6/Faq";
import BlockGuide from "../../../components/home/home-6/BlockGuide_2";
import Surroundings from "../../../components/home/home-6/Surroundings_Homepage";
import axios from "axios";
import Travellers from "../../../components/home/home-2/Travellers";
import LocationTopBar from "../../../components/common/LocationTopBar";
import Banner from "../../../components/home/home-6/components/Banner";
import IntroTown from "../../../components/home/home-6/components/IntroTown";
import {useState } from "react";
import { useRouter } from "next/router";
import NotFound from "../../../components/common/NotFound";
import Top_cars_in_area from "../../../components/home/home-6/Top_cars_in_area";
import Top_companies_in_area from "../../../components/home/home-6/Top_companies_in_area";
import { useTranslation } from "react-i18next";
import GroupData from "../../../components/common/Groupdata";
import { modifiedPara,customizeAirport } from "../../../utils";
import Head from "next/head"
// import Surroundings from "../../components/hotel-single/Surroundings";

const Destinations = ({ isFind, data }) => {
    const {t,i18n} = useTranslation()
    const [herodata, setData] = useState({ country: data?.country?.name, airport: data?.name, companiesNum: data?.country?.length })
    const router = useRouter()
    const {locales} = useRouter()
   
  
    return (
        <>
         <Head>
         {/* <title>Okay that's new title</title> */}
        <title>{modifiedPara(data?.head?.title,data?.country?.name,data?.name,data?.bname)}</title>
        {/* <meta name="description" content={`${customizeAirport(data?.bname)} ${t('Car_Rental_at')} at ${customizeAirport(data?.name)}${data?.country?.name?(', '+data?.country?.name):''} | Boardzie`}/> */}
        <meta name="description" content={modifiedPara(data?.head?.description,data?.country?.name,data?.name,data?.bname) ||`${t('best_car_rent')} ${customizeAirport(data?.name)} ${data?.country?.name?(customizeAirport(data?.country?.name)):""} ${t('with_top_car')} ${customizeAirport(data?.name)}. ${t('book_now_with')} Boardzie.com`} />


        {locales?.map((el) => {
          return <link rel="alternate" hrefLang={el} href={`https://www.boardzie.com/${el!=='en'?el+'/':''}${data?.country?.name?(data?.country?.name):data?.name}/${data?.country?.name?(data?.name):'brands'}/${data?.bname}`} />
        })}
        </Head>
            {/* <Seo pageTitle={`${customizeAirport(data?.bname)} ${t('Book_car_rental_at')} ${customizeAirport(data?.name)}`} /> */}
            {/* <div className="header-margin"></div> */}
            <DefaultHeader />
            {!!isFind && <div>
                <section className="">
                    <div className="">
                        <div className="row">
                            <Banner type={data?.type} data={herodata} name={data?.bname}  heading={modifiedPara(data?.head?.h1,data?.country?.name,data?.name,data?.bname) || `${customizeAirport(data?.bname)} ${t('Book_car_rental_at')} ${customizeAirport(data.name)}`}   />
                        </div>
                        <LocationTopBar country={(data?.country?.name) || (data?.name)} airport={data?.country?.name?(data?.name):null} brand={data?.bname}/>
                        <div className="row x-gap-20 px-2 lg:px-10 y-gap-20 items-center pt-20 item_gap-x10">
                            {/* <Categories /> */}
                        </div>
                        <div className="container y-gap-20 px-2  lg:px-10 pt-40"><IntroTown cn={data?.country?.name || data?.name} ap={data?.country?.name?(data.name):null} bn={data?.bname} data={data?.para}/></div>
                        <div className="mt-30 border-top-light" />
                    </div>
                </section>

                {data?.brands?.length > 0 && <section className=" layout-pb-md">
                    <div className="container">
                        <div className="row y-gap-20 justify-between items-end">
                            <div className="col-auto">
                                <div className="sectionTitle -md">
                                    <h2 className="sectionTitle__title">
                                    {t('most_popular')} {data?.bname} {t('car_rental_in')} {customizeAirport(data?.name)}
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

                <section className="layout-pt-md layout-pb-md bg-light-2">
                    <div className="container">
                        <h2 className="sectionTitle__title pb-10 text-center">{t('Why_Choose_Us')}</h2>
                        <div className="mt-10" />
                        <div className="row y-gap-30">
                            <BlockGuide />
                        </div>
                    </div>
                </section>


                {data?.companies?.length > 0 && <section className=" layout-pb-md">
                    <div className="container">
                        <div className="row y-gap-30 pt-40 sm:pt-20">
                            <div className="px-5">
                                <div className="row y-gap-20 mt-5 px-5 justify-between items-end">
                                    <div className="col-auto">
                                        <div className="sectionTitle -md">
                                            <h2 className="sectionTitle__title">Top {data?.companies?.length} {t('Car_Rental_Companies_Executing_in')} {data?.bname} {customizeAirport(data.name)}</h2>
                                        </div>
                                    </div>
                                    {/* End .col */}
                                    {/* <div className="col-auto">
                    <Link
                      href="#"
                      className="button -md -blue-1 bg-blue-1-05 text-blue-1"
                    >
                      More <div className="icon-arrow-top-right ml-15" />
                    </Link>
                  </div> */}
                                </div>
                            </div>
                            <Top_companies_in_area mode='company'  data={data?.companies} />

                        </div>
                    </div>


                    {/* <div className="container">


            <div className="row y-gap-30 pt-40 sm:pt-20">
              <Flights />
            </div>
          </div> */}
                    {/* End .container */}
                </section>}
                {data?.groups?.length>0 &&
                <section className=" layout-pb-md">

                    <div className="container">
                        <div className="row y-gap-30 pt-40 sm:pt-20">
                            <div className="px-5">
                                <div className="row y-gap-20 mt-5 px-5 justify-between items-end">
                                    <div className="col-auto">
                                        <div className="sectionTitle -md">
                                            <h2 className="sectionTitle__title">{t("Popular_Car_Rental_Groups")} {data?.bname}</h2>
                                        </div>
                                    </div>
                                </div>
                            </div>
                          <GroupData data={data?.groups}/>
                        </div>
                    </div>
                </section>}
                {data?.underage?.length>0 &&
                <section className=" layout-pb-md">
                    <div className="container">
                        <div className="row y-gap-30 pt-40 sm:pt-20">
                            <div className="px-5">
                                <div className="row y-gap-20 mt-5 px-5 justify-between items-end">
                                    <div className="col-auto">
                                        <div className="sectionTitle -md">
                                            <h2 className="sectionTitle__title">{customizeAirport(data?.bname)} {t("Most_Popular_Car_Rental_in")} {customizeAirport(data?.name)}</h2>
                                        </div>
                                    </div>
                                </div>
                            </div>
                          <GroupData data={data?.underage}/>
                        </div>
                    </div>
                </section>}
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
                        {/* End .row */}

                        <Travellers />
                        {/* End travellers component */}
                    </div>
                    {/* End .container */}
                </section>

                <section className="pt-40">
                    <div className="container">
                        <div className="row">
                            <div className="col-12">
                                <h3 className="text-22 fw-500">{t('Nearby_Car_Rentals')}</h3>
                            </div>
                        </div>

                        <div className="row x-gap-50 y-gap-30 pt-20">
                            <Surroundings countryName={data?.country?.name?data?.country?.name:data?.name}/>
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
                {/* End top destinations */}
            </div>
            }
            {
                !!!isFind && <div><NotFound /></div>
            }
            {/* <CallToActions /> */}

            <Footer5 />
            {/* End Call To Actions Section */}
        </>
    );
};
// export async function getServerSideProps(context) {
//     let query = context.query
//     let isFind = false
//     let {locale} = context
//     let data = null
//     if (query.country && query.airport) {
//         try {
//             if (query.airport != 'company' && query.airport != 'brands') {
//                 let url = `${process.env.NEXT_PUBLIC_SERVER_URL}/api/v1/links/getBrands?name=${query.brands}&airport=${query.airport}&country=${query.country}&lang=${locale}`
//                 let result = await axios.get(url)
//                 result = result.data
//                 data = result.data || null
//                 if (result.status === 'success') {
//                     isFind = true
//                     data.bname = query.brands
//                 }
//             }
//             else {
//                 let url = `${process.env.NEXT_PUBLIC_SERVER_URL}/api/v1/links/getCountryBrands?name=${query.brands}&country=${query.country}&lang=${locale}`
//                 let result = await axios.get(url)
//                 result = result.data
                
//                 data = result.data || null
//                 if (result?.status === 'success') {
//                     isFind = true
//                     data.bname = query?.brands
//                 }
//             }
//         } catch (err) {
            
//             isFind = false
//             //   
//         }
//     }

//     return {
//         props: {
//             isFind,
//             data
//         }
//     }
// }
// export default dynamic(() => Promise.resolve(Destinations), { ssr: false });
export default Destinations
