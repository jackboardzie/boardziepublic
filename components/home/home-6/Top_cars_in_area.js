import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper";
// import { destinations3 } from "../../../data/desinations";
import Link from "next/link";
import Image from "next/image"
import { useRouter } from "next/router";
// import locale from "antd/es/date-picker/locale/en_US";

const Travellers = ({data,mode}) => {
  const router = useRouter()
  const {locales,locale} = useRouter()
  function changeLocation(val) {
    const currentUrl = window.location.href;
    const url = new URL(currentUrl);
    let numArr = url.pathname.split('/')
    let st =  1;
    if(locales.includes(numArr[st])){
      st=st+1
    }
    let airport = numArr[st+1]
    
    if(mode==='country'){
      airport = 'brands'
    } 
   let locale_val = locale === 'en'?'':'/'+locale
    const newUrl = locale_val+ '/'+numArr[st]+'/'+airport+'/'+val
    
    // 
    router.push(newUrl)
    window.location.reload()
  }
  function customizeAirport(data) {
    let val = data?.split("-")
    val = val?.map(el => {
        return el[0].toUpperCase() + el.slice(1, el.length).toLowerCase()
    });
    val = val?.join(" ")
    return val
}
  return (
    <div className="pt-40 overflow-hidden js-section-slider">
      <Swiper
        spaceBetween={30}
        modules={[Navigation, Pagination]}
        navigation={{
          nextEl: ".js-places-next",
          prevEl: ".js-places-prev",
        }}
        pagination={{
          el: ".js-places-pag",
          clickable: true,
        }}
        breakpoints={{
          540: {
            slidesPerView: 2,
            spaceBetween: 20,
          },
          768: {
            slidesPerView: 2,
            spaceBetween: 22,
          },
          1024: {
            slidesPerView: 3,
          },
          1200: {
            slidesPerView: 5,
          },
        }}
      >
        {data && data.map((item) => (
          <SwiperSlide key={item.id}>
            <button
            // href={`${item.name}`}
            
              onClick={()=>{changeLocation(item?.name)}}
              className="citiesCard -type-2"
              data-aos="fade"
              data-aos-delay={item.delayAnimation}
            >
              <div className="citiesCard__image rounded-4 ratio ratio-16:9" style={{width:'200px'}}>
                <Image
                width={120}
                height={0}
                loading="lazy"
                quality={100}
                  className="img-ratio rounded-4 js-lazy"
                  src={`/img/cars/${item.name}.png`}
                  alt={`Book ${item.name} for rent`}
                  // unoptimized
                />
              </div>
              <div className="citiesCard__content mt-10">
                <h4 className="text-18 lh-13 fw-500 text-dark-1">
                  {customizeAirport(item.name)}
                </h4>
                {/* <div className="text-14 text-light-1">
                  {item.travellers}
                </div> */}
              </div>
            </button>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Travellers;
