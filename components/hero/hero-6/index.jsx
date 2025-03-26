import { useRouter } from "next/router";
import MainFilterSearchBox from "./MainFilterSearchBox_working";
import { useTranslation } from 'react-i18next';



const Index = ({show_form}) => {
  const {t} = useTranslation()
  const {locale} = useRouter()
  return (
    // before:bg-[url('/img/backgrounds/background-search.jpg')]
    <section className="masthead -type-6 relative h-full before:absolute after:absolute after:opacity-40 after:top-0 after:left-0 after:bg-yellow-400 before:w-full before:bg-cover before:h-full before:top-0 before:left-0 " style={{backgroundSize:'cover',paddingTop:'0px',paddingBottom:'0px'}}>
      <div className="absolute left-0 top-0 w-full h-full overflow-hidden -z-10">
        {/* <img alt="image" src="/img/backgrounds/background-search-car-rental.jpg" className="js-lazy" /> */}
      </div>

      <div className="container">
        <div className="row justify-center">
          <div className="col-xl-9">
            {/* <div className="text-center">
              <h1
                className="text-60 lg:text-40 md:text-30 relative z-30 text-white"
                data-aos="fade-up"
              >{t('homepage_front_heading')}
              </h1>
              <p
                className="text-white mt-5"
                data-aos="fade-up"
                data-aos-delay="100"
              >
                {t('line_below_heading_home_hero')}
              </p>
            </div> */}
            {/* End hero title */}
           
            <div className="">
            <MainFilterSearchBox locale={locale}/>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Index;
