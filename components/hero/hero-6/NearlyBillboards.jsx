"use client";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper";
import { Scrollbar } from "swiper";
import useNearestBillboards from "@/hooks/useNearestBillboards";
import { LuLoaderCircle } from "react-icons/lu";
const NearlyBillboards = ({ lat, lng }) => {
  const { billboards, isBillboardsDataLoading } = useNearestBillboards({
    lat,
    lng,
  });

  return (
    <div className="overflow-x-hidden">
      {isBillboardsDataLoading ? (
        <div className="w-full h-[40vh] max-h-[300px] flex flex-col gap-[10px] items-center justify-center text-[34px] leading-[42px]">
          <div className="text-center text-sm">Fetching Billboards...</div>
          <LuLoaderCircle className="size-[30px] text-blue-500 animate-spin" />
        </div>
      ) : (
        <Swiper
          spaceBetween={30}
          className="overflow-visible"
          scrollbar={{
            el: ".js-popular-destination-scrollbar",
            draggable: true,
          }}
          modules={[Scrollbar, Navigation]}
          // navigation={{
          //   nextEl: ".js-destination-next",
          //   prevEl: ".js-destination-prev",
          // }}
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
              slidesPerView: 3,
            },
          }}
        >
          {billboards &&
            billboards !== null &&
            billboards?.map((item) => (
              <SwiperSlide key={item.id} className="w-full min-w-[350px]">
                <a
                  href={item?.link}
                  className="min-w-[350px] min-h-[350px] w-full rounded-lg block relative"
                  key={item.id}
                >
                  <div className="absolute -z-10 top-0 left-0 w-full h-full">
                    <Image
                      width={300}
                      height={400}
                      src={item?.img || ""}
                      alt="image"
                      className="js-lazy w-full h-full rounded-lg object-cover"
                    />
                  </div>
                  <div className="flex flex-col h-[350px] justify-end text-center pt-30 pb-20 px-20">
                    <div className="" />
                    <div className="">
                      <div className="text-14 text-white">{item.hoverText}</div>
                    </div>
                    <div className="">
                      <h4 className="text-[15px] md:text-20 lh-13 relative z-30 before:-z-10 before:rounded-lg before:left-0 text-white before:absolute before:w-full before:h-full before:bg-gray-800 before:opacity-50 mb-20">
                        {item.city}
                      </h4>
                      <a
                        href={item.link}
                        className="button z-30 col-12 py-[1rem] bg-[white] hover:bg-blue-800 hover:text-white text-dark-1"
                      >
                        Discover
                      </a>
                    </div>
                  </div>
                </a>
              </SwiperSlide>
            ))}
        </Swiper>
        // </div>
      )}
      <button className="section-slider-nav  -prev flex-center button -blue-1 bg-white shadow-1 size-[40px] rounded-full sm:d-none js-destination-prev">
        <i className="icon icon-chevron-left text-12" />
      </button>
      <button className="section-slider-nav -next flex-center button -blue-1 bg-white shadow-1 size-[40px] rounded-full sm:d-none js-destination-next">
        <i className="icon icon-chevron-right text-12" />
      </button>
      <div className="slider-scrollbar bg-light-2 mt-2 lg:mt-[10rem]  js-popular-destination-scrollbar" />
    </div>
  );
};

export default NearlyBillboards;
