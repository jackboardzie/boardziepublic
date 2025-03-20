import { useEffect, useState } from "react";
import MainFilterSearchBox from "../../../hero/hero-6/MainFilterSearchBox_working";
import Image from "next/image";
import { useTranslation } from "react-i18next";
import { useRouter } from "next/router";

const Banner = (props) => {
  const [data,setData]=useState()
  const {t} = useTranslation()
  const {locale} = useRouter()
  function customizeAirport(data){
let val = data?.split("-")
val = val?.map(el => {
  return el&& el[0].toUpperCase()+el.slice(1,el.length).toLowerCase()
});


val = val?.join(" ")
return val
  }
  useEffect(()=>{
    let initData = {
      ...props?.data,
      country:props?.data?.country,
      airport:customizeAirport(props?.data?.airport)
      
    }
    setData(initData)
  },[])
  return (
    <div className="col-12 ">
      <div className="relative  d-flex justify-center">
        <div
          // src="/img/pages/destinations/1.png"
          // alt="image"
          className="col-12 bg-blue-500 rounded-4 relative before:absolute after:absolute after:opacity-40 after:top-0 after:left-0 after:bg-yellow-400 before:w-full before:bg-cover before:h-full before:top-0 before:left-0 before:bg-[url('/img/backgrounds/background-search-car-rental.jpg')]"
          style={{ minHeight: " 100%",maxHeight: " 100%",backgroundImage:"url('/img/backgrounds/background-search-car-rental.jpg')",backgroundSize:'cover',position:'absolute' }}
        />
        <div className="w-full">
        <div className="relative z-2 px-50 py-60 md:py-20 md:px-30" style={{ maxHeight: "max-content",}}>
          <h1 className="text-50 fw-600 text-white lg:text-40 md:text-30">
            {props.heading&&<div className="text-center">{props.heading}</div>}
            {data&&!props.heading&&<div style={{textAlign:'center'}}>{t('Car_Rental_at')} {data?.airport} {data?.country?.toUpperCase()}</div>}
          </h1>
          <h2 className="text-white text-center lg:text-left" style={{fontSize:'17px'}}>
          {t('Book_car_rental_at')} {data?.airport} {t("airport_from_one_of_the")} {data?.companiesNum} {t('rental_agencies_either_onsite_or_off_the_air_hub')}!
          </h2>
        {props.type&&props.type==='companies'&&<div className="d-flex my-5 justify-center"><Image width={250} height={50} loading="lazy" src={`/img/companies/${props.name}.png`} alt="" /></div>}
         
        </div>
        <div className="mt-4 ">
          <MainFilterSearchBox locale={locale}/>
        </div>        
        </div>
        {/* <div className="absolute d-flex justify-end items-end col-12 h-full z-1 px-10 py-10">
          <button className="button -md -blue-1 bg-white text-dark-1 text-14 fw-500">
          See All 90 Photos
          </button>
        </div> */}
        </div>
      <section>
          <div className="w-screen flex justify-center">
            <img unoptimized src="/img/companies/comp_header.jpg" />
            </div>
        </section>
    </div>
  );
};

export default Banner;
