import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper";
import { destinations2 } from "../../../data/desinations";
import Link from "next/link";
import Image from "next/image";

const Travellers = () => {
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
        {destinations2.map((item) => (
          <SwiperSlide key={item.id}>
            <a
              href={`${item.link}`}
              className="citiesCard -type-2 cursor-default"
              data-aos="fade"
              data-aos-delay={item.delayAnimation}
            >
              <div className="citiesCard__image rounded-4 ratio ratio-3:4">
                <Image
                  width={0}
                  height={0}
                  className="img-ratio rounded-4 js-lazy"
                  src={item.img}
                  alt="image"
                  unoptimized
                />
              </div>
              <div className="citiesCard__content mt-10">
                <h4 className="text-18 lh-13 fw-500 text-dark-1">
                  {item.title}
                </h4>
                <div className="text-14 text-light-1">
                  {/* <a href={item.link}>Discover</a> */}
                </div>
              </div>
            </a>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Travellers;
