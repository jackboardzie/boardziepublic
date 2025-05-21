"use client"
import Image from 'next/image';
import React, { useState } from 'react';
import { BsGrid1X2 } from 'react-icons/bs';
import { useMediaQuery } from "react-responsive"
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper";
import { MdArrowBackIos, MdArrowForwardIos, MdHideSource } from "react-icons/md";

interface DynamicImageGridProps {
    images: string[];
    onShowMore?: () => void;
    status: "Available" | "Booked" | "Sold" | "Unknown"
}

export default function DynamicImageGrid({ images, onShowMore, status }: DynamicImageGridProps) {
    const count = images?.length;
    const moreCount = count - 5;
    const isMax768 = useMediaQuery({ maxWidth: 768 })
    const [isHovered, setIsHovered] = useState(false);

    if (count === 0) return null;

    return (
        <div className="w-full flex flex-row flex-nowrap gap-2 relative h-[400px] max-h-[400px] rounded-[14px] overflow-hidden max-lg:h-[40vw] max-md:w-[80vw] max-md:mx-auto max-sm:h-[60vw] max-md:overflow-hidden ">
            <div className='absolute z-40 top-3 left-3 bg-white shadow-sm text-black text-sm font-semibold px-[15px] py-[4px] rounded-[3px] flex items-center gap-[6px]'>
                <div className={`w-[9px] h-[9px] shrink-0 ${status === "Available" ? "bg-green-500" : status === "Booked" ? "bg-yellow-500" : status === "Sold" ? "bg-red-500": status === "Unknown" && "bg-gray-500"} rounded-full`} />
                <div>{status}</div>
            </div>

            {isMax768 ? (<div
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            >
                    <Swiper
                        spaceBetween={30}
                        className="w-[calc(100vw-48px)] h-[40vw] max-md:w-[80vw] max-sm:h-[60vw]"
                        modules={[Navigation, Pagination]}
                        loop={true}
                        pagination={{
                            clickable: true,
                            dynamicBullets: true,
                        }}
                        navigation={{
                            nextEl: `#dynamic-grid-image-next-image-btn`,
                            prevEl: `#dynamic-grid-image-prev-image-btn`,
                        }}
                        slidesPerView={1}
                    >
                        {images?.map((item, index) => (
                            <SwiperSlide key={`image-${index + 1}`}>
                                <Image src={item} alt={`image-${index + 1}`} width={340} height={180} className="w-[calc(100vw-48px)] h-[40vw] object-cover object-center max-md:rounded-[14px] max-md:w-[80vw] max-md:overflow-hidden max-sm:h-[60vw]" />
                            </SwiperSlide>
                        ))}
                    </Swiper>
                    <button id='dynamic-grid-image-prev-image-btn' type="button" onClick={(e) => e.stopPropagation()} className={`${isHovered ? "!flex" : "!flex"} duration-200 transition-all section-slider-nav left-[15px] size-[25px] flex-center text-white shadow-1 sm:d-none  max-md:left-[30px]`}>
                        <MdArrowBackIos size={25} />
                    </button>
                    <button id='dynamic-grid-image-next-image-btn' type="button" onClick={(e) => e.stopPropagation()} className={`${isHovered ? "!flex" : "!flex"} duration-200 transition-all section-slider-nav right-[10px] size-[25px] flex-center text-white shadow-1 sm:d-none max-md:right-[30px]`}>
                        <MdArrowForwardIos size={25} />
                    </button>
            </div>)
                : <>
                    {count === 1 && (
                        <div className="flex-1 h-full relative group cursor-pointer">
                            <Image
                                src={images[0]}
                                alt="image-0"
                                width={800}
                                height={400}
                                className="w-full h-full object-cover "
                            />
                            <div className="absolute top-0 w-full h-full group-hover:bg-black/30 duration-200 transition-all" />
                        </div>
                    )}

                    {count === 2 &&
                        images.map((src, i) => (
                            <div key={i} className="basis-1/2 flex-shrink h-full relative group cursor-pointer">
                                <Image
                                    src={src}
                                    alt={`image-${i}`}
                                    width={400}
                                    height={400}
                                    className="w-full h-full object-cover "
                                />
                                <div className="absolute top-0 w-full h-full group-hover:bg-black/30 duration-200 transition-all" />
                            </div>
                        ))}

                    {count === 3 && (
                        <>
                            <div className="basis-[70%] flex-shrink h-full relative group cursor-pointer">
                                <Image
                                    src={images[0]}
                                    alt="image-0"
                                    width={700}
                                    height={400}
                                    className="w-full h-full object-cover "
                                />
                                <div className="absolute top-0 w-full h-full group-hover:bg-black/30 duration-200 transition-all" />
                            </div>
                            <div className="basis-[30%] flex flex-col gap-2 flex-shrink h-full">
                                {[images[1], images[2]].map((src, j) => (
                                    <div key={j} className="flex-1 h-1/2 relative group cursor-pointer">
                                        <Image
                                            src={src}
                                            alt={`image-${j + 1}`}
                                            width={300}
                                            height={195}
                                            className="w-full h-full object-cover "
                                        />
                                        <div className="absolute top-0 w-full h-full group-hover:bg-black/30 duration-200 transition-all" />
                                    </div>
                                ))}
                            </div>
                        </>
                    )}

                    {count === 4 && (
                        <>
                            <div className="basis-1/2 flex-shrink h-full relative group cursor-pointer">
                                <Image
                                    src={images[0]}
                                    alt="image-0"
                                    width={600}
                                    height={400}
                                    className="w-full h-full object-cover "
                                />
                                <div className="absolute top-0 w-full h-full group-hover:bg-black/30 duration-200 transition-all" />
                            </div>
                            <div className="basis-1/4 flex-shrink flex flex-col gap-2 h-full">
                                {[images[1]].map((src, j) => (
                                    <div key={j} className="flex-1 h-full relative group cursor-pointer">
                                        <Image
                                            src={src}
                                            alt={`image-${j + 1}`}
                                            width={300}
                                            height={195}
                                            className="w-full h-full object-cover "
                                        />
                                        <div className="absolute top-0 w-full h-full group-hover:bg-black/30 duration-200 transition-all" />
                                    </div>
                                ))}
                            </div>
                            <div className="basis-1/4 flex flex-col gap-2 flex-shrink h-full">
                                {[images[2], images[3]].map((src, j) => (
                                    <div key={j} className="flex-1 h-1/2 relative group cursor-pointer">
                                        <Image
                                            src={src}
                                            alt={`image-${j + 2}`}
                                            width={300}
                                            height={195}
                                            className="w-full h-full object-cover "
                                        />
                                        <div className="absolute top-0 w-full h-full group-hover:bg-black/30 duration-200 transition-all" />
                                    </div>
                                ))}
                            </div>
                        </>
                    )}

                    {count >= 5 && (
                        <>
                            <div className="basis-1/2 flex-shrink h-full relative group cursor-pointer">
                                <Image
                                    src={images[0]}
                                    alt="image-0"
                                    width={600}
                                    height={400}
                                    className="w-full h-full object-cover "
                                />
                                <div className="absolute top-0 w-full h-full group-hover:bg-black/30 duration-200 transition-all" />
                            </div>
                            <div className="basis-1/4 flex flex-col gap-2 flex-shrink h-full">
                                {[images[1], images[2]].map((src, j) => (
                                    <div key={j} className="flex-1 h-1/2 relative group cursor-pointer">
                                        <Image
                                            src={src}
                                            alt={`image-${j + 2}`}
                                            width={300}
                                            height={195}
                                            className="w-full h-full object-cover "
                                        />
                                        <div className="absolute top-0 w-full h-full group-hover:bg-black/30 duration-200 transition-all" />
                                    </div>
                                ))}
                            </div>
                            <div className="basis-1/4 flex flex-col gap-2 flex-shrink h-full">
                                {[images[3], images[4]].map((src, j) => (
                                    <div key={j} className="flex-1 h-1/2 relative group cursor-pointer">
                                        <Image
                                            src={src}
                                            alt={`image-${j + 2}`}
                                            width={300}
                                            height={195}
                                            className="w-full h-full object-cover "
                                        />
                                        <div className="absolute top-0 w-full h-full group-hover:bg-black/30 duration-200 transition-all" />
                                    </div>
                                ))}
                            </div>
                            {moreCount > 0 && (
                                <button
                                    onClick={onShowMore}
                                    className="absolute bottom-3 right-3 bg-white shadow-sm text-black text-sm px-[15px] py-[6px] rounded-[3px] flex items-center gap-[8px]"
                                >
                                    <BsGrid1X2 />
                                    <span className="font-semibold">See all {count} photos</span>
                                </button>
                            )}
                        </>
                    )}
                </>}
        </div>
    );
}

