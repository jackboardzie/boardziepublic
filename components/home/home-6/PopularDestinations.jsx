"use client"
import { useEffect, useState } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper";
import { Scrollbar } from "swiper";
import { destinations2 } from "../../../data/desinations";
import { useUserLocationBounds } from "@/hooks/useUserLocationBounds";
import axios from "axios";
import { useAuth } from "@/components/context/AuthContext";
import ApiService from "@/lib/Service";

const PopularDestinations = () => {
  const { bounds } = useUserLocationBounds(5000)
  const [billboards, setBillboards] = useState([]);
  const { user } = useAuth()

  const fetchBillboards = async (
    neLat,
    neLng,
    swLat,
    swLng,
    searchName,
    page,
    limit
  ) => {
    const params = {
      ...(neLat && { neLat }),
      ...(neLng && { neLng }),
      ...(swLat && { swLat }),
      ...(swLng && { swLng }),
      ...(searchName && { searchName }),
      ...(page && { page }),
      ...(limit && { limit }),
    };

    const response = user
      ? await ApiService.get('/api/billboards', params)
      : await axios.get(`${process.env.NEXT_PUBLIC_SERVER_URL}/api/billboards`, {
        params,
      });

    const { data, userBillboards, success } = user ? response : response.data;
    let returnResposne = []
    if (success) {
      let new_data = data || []
      console.log("new_data: ", new_data)
      let new_user_data = userBillboards || []
      console.log("new_user_data: ", new_user_data)
      returnResposne = [...new_data, ...new_user_data]
      console.log("returnResposne: ", returnResposne)
      return returnResposne
    } else {
      return returnResposne
    }
  };


  useEffect(() => {
    const fetchData = async () => {
      const data = await getNearestBillboards();
      if (data) {
        const formatted = data?.map((d) => (
          {
            id: d?._id,
            hoverText: "",
            city: `${d?.location?.city ? d?.location?.city + ',' : ''} ${d?.location?.state}, ${d?.location?.country}`,
            link: `/search?location=${d?.location?.coordinates?.[1]},${d?.location?.coordinates?.[0]}&zoom=12`,
            img: d?.images?.length > 0 ? d?.images?.[0]?.url : `https://maps.googleapis.com/maps/api/streetview?size=500x500&location=${d?.location?.coordinates?.[1]},${d?.location?.coordinates?.[0]}&key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY}`,
          }
        ));
        setBillboards(formatted);
      }
    };
    fetchData();
  }, [bounds]);

  // console.log(billboards)

  const getNearestBillboards = async () => {
    let neLat = bounds?.neLat
    let neLng = bounds?.neLng
    let swLat = bounds?.swLat
    let swLng = bounds?.swLng
    let data = await fetchBillboards(neLat, neLng, swLat, swLng)
    console.log("Nearest data locs: ", data)
    return Array.isArray(data) ? data : [];
  }

  return (
    <>
      {/* <div>
        {location ? (
          <p>
            Latitude: {location.latitude}, Longitude: {location.longitude}
          </p>
        ) : (
          <p>Fetching location...</p>
        )}
      </div> */}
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
    </>
  );
};

export default PopularDestinations;
