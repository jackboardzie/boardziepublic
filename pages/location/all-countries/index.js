import dynamic from "next/dynamic";
import Seo from "../../../components/common/Seo";
import PopularDestinations from "../../../components/home/home-6/PopularDestinations";
import Footer5 from "../../../components/footer/footer-5";
import Header6 from "../../../components/header/header-6";
import Hero6 from "../../../components/hero/hero-6";
import BlockGuide from "../../../components/home/home-6/BlockGuide";
import AddBanner from "../../../components/home/home-6/AddBanner";
import Faq from "../../../components/home/home-6/Faq";
import Blog from "../../../components/home/home-6/Blog";
import Destinations from "../../../components/home/home-6/Destinations";
import AppBanner from "../../../components/home/home-6/AppBanner";
import Testimonials from "../../../components/home/home-6/Testimonial";
import Surroundings from "../../../components/home/home-6/Surroundings_Homepage";
import { useTranslation } from "react-i18next";
import { useRouter } from "next/router";
import axios from "axios"
import{useEffect}from 'react'
const Home_6 = (result) => {
  const { t } = useTranslation()
  const { locale } = useRouter()
  useEffect(()=>{

  },[])
  return (
    <>
      <Seo pageTitle="Best Billboards Available for rent near you!" />
      <Header6 />
      {/* End Header 6 */}

      {/* <Hero6 /> */}
      {/* End Hero 6 */}


      {/* End Block Guide */}

      {/* <section className="layout-pt-md layout-pb-md">
        <div className="container">
          <div className="row justify-center text-center">
            <div className="col-auto">
              <div className="sectionTitle -md">
                <h2 className="sectionTitle__title">{t('special_offers')}</h2>
                <p className=" sectionTitle__text mt-5 sm:mt-0">
                  {t('special_offers_p')}
                </p>
              </div>
            </div>
          </div>
          <div className="row y-gap-20 pt-40">
            <AddBanner />
          </div>
        </div>
      </section> */}

      

      {/* <section className="layout-pt-md layout-pb-md bg-light-2">
        <div className="container">
          <div className="row y-gap-30">
            <BlockGuide />
          </div>
        </div>
      </section> */}

     
    
      {result?.data?.data?.length > 0 && <section className="pt-[10rem]">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <h3 className="text-22 fw-500">Billboards in all Countries</h3>
            </div>
          </div>
          <div className="row x-gap-2 y-gap-2 pt-20">
            <Surroundings mode={'location'} result={result?.data} />
          </div>
        </div>
      </section>}

      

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
      </section> */}
{/* 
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

      {/* <section className="layout-pt-md layout-pb-lg">
        <div className="container">
          <div className="row">
            <div className="col-auto">
              <div className="sectionTitle -md">
                <h2 className="sectionTitle__title">{t('destination_we_love')}</h2>
              </div>
            </div>
          </div>
          <div className="tabs -pills pt-40 js-tabs">
            <Destinations data={result}/>
          </div>
        </div>
      </section> */}

      {/* <section className="layout-pt-md layout-pb-lg">
        <div className="container">
          <div className="row justify-center text-center">
            <div className="col-auto">
              <div className="sectionTitle -md">
                <h2 className="sectionTitle__title">
                  {t('get_inspirateion')}
                </h2>
              </div>
            </div>
          </div>
          <div className="row y-gap-30 pt-40">
            <Blog />
          </div>
        </div>
      </section> */}


      {/* <AppBanner /> */}
      <Footer5 />
    </>
  );
};
// export async function getServerSideProps(context) {
//   const host = process.env.NEXT_PUBLIC_SERVER_URL
//   let result = null
//   try{
//   let url = `${host}/api/v1/links/getRandom?branch=country&limit=40&countryLimit=20`
//   result = await axios.get(url)
//   result = result.data
//   }catch(err){
    
//   }
  
//   return {
//     props: {
//       data: result
//     }
//   }
// }
export default dynamic(() => Promise.resolve(Home_6), { ssr: false });
