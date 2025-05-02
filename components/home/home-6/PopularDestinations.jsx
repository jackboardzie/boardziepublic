"use client"
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper";
import { Scrollbar } from "swiper";;
import useNearestBillboards from "@/hooks/useNearestBillboards";
import { LuLoaderCircle } from "react-icons/lu";
const PopularDestinations = () => {
  const { billboards, isBillboardsDataLoading } = useNearestBillboards()

  return (
    <>
      {
        isBillboardsDataLoading ? (<div className='w-full h-[40vh] max-h-[300px] flex flex-col gap-[10px] items-center justify-center text-[34px] leading-[42px]'>
          <div className="text-center text-sm">Fetching Billboards...</div>
          <LuLoaderCircle className='size-[30px] text-blue-500 animate-spin' />
        </div>)
          : <>
            <Swiper
              spaceBetween={30}
              className="overflow-visible"
              scrollbar={{
                el: ".js-popular-destination-scrollbar",
                draggable: true,
              }}
              modules={[Scrollbar, Navigation]}
              navigation={{
                nextEl: ".js-destination-next",
                prevEl: ".js-destination-prev",
              }}
              breakpoints={{
                500: {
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
                  slidesPerView: 4,
                },
              }}
            >
              {billboards && billboards !== null && billboards?.map((item) => (
                <SwiperSlide key={item.id}>
                  <a
                    href={item?.link}
                    className="citiesCard -type-1 d-block rounded-4"
                    key={item.id}
                  >
                    <div className="citiesCard__image ratio ratio-3:4">
                      <Image
                        width={300}
                        height={400}
                        src={item.img}
                        alt="image"
                        className="js-lazy object-cover"
                      />
                    </div>
                    <div className="citiesCard__content d-flex flex-column justify-between text-center pt-30 pb-20 px-20">
                      <div className="citiesCard__bg" />
                      <div className="citiesCard__top">
                        <div className="text-14 text-white">{item.hoverText}</div>
                      </div>
                      <div className="citiesCard__bottom">
                        <h4 className="text-26 md:text-20 lh-13 relative z-30 before:-z-10 before:rounded-lg before:left-0 text-white before:absolute before:w-full before:h-full before:bg-gray-800 before:opacity-50 mb-20">
                          {item.city}
                        </h4>
                        <a href={item.link} className="button col-12 h-60 -blue-1 bg-white text-dark-1">
                          Discover
                        </a>
                      </div>
                    </div>
                  </a>
                </SwiperSlide>
              ))}
            </Swiper>

            <div>
              <button className="section-slider-nav  -prev flex-center button -blue-1 bg-white shadow-1 size-[40px] rounded-full sm:d-none js-destination-prev">
                <i className="icon icon-chevron-left text-12" />
              </button>
              <button className="section-slider-nav -next flex-center button -blue-1 bg-white shadow-1 size-[40px] rounded-full sm:d-none js-destination-next">
                <i className="icon icon-chevron-right text-12" />
              </button>
              <div className="slider-scrollbar bg-light-2 mt-40  js-popular-destination-scrollbar" />
            </div>
          </>}
    </>
  );
};

export default PopularDestinations;
