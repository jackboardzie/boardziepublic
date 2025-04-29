import React, { useEffect, useState } from "react";
import { FaHeart } from "react-icons/fa";
import { Heart, Share2 } from "lucide-react";
import toast from "react-hot-toast";
import { useAuth } from "../../context/AuthContext";
import { useMainContext } from "../../context/MainContext";
import { useBillboardHook } from "@/components/context/BillboardContext";
import { FaLocationDot } from "react-icons/fa6";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper";
import Image from "next/image";
import { MdArrowBackIos, MdArrowForwardIos, MdHideSource } from "react-icons/md";
import { getDaysSince } from "@/utils";
import { IoEllipsisHorizontalOutline } from "react-icons/io5";
import { BsUiRadiosGrid, BsCircle } from "react-icons/bs";
import { GrCompare } from "react-icons/gr";
import { FaCheck } from "react-icons/fa6";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import ApiService from "@/lib/Service";
import { useRouter } from "next/navigation";
import SimilarBillboardsModel from "./SimilarBillboardsModel/SimilarBillboardsModel";

const GOOGLE_MAPS_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY;

export default function SingleBox({
  billboard,
  handleSidebarClick,
  isSimilarBillboardBox = false,
  isCompare = false,
  setIsCompare,
  setSelectedBillboardsForComparison,
  selectedBillboardsForComparison
}) {
  const { useModal } = useMainContext();
  const { likeBillboard } = useBillboardHook();
  const { user } = useAuth();
  const router = useRouter()
  const [isLiked, setIsLiked] = useState(
    user?.likedBillboards?.includes(billboard?._id)
  );
  const [isHiddenByUser, setIsHiddenByUser] = useState(
    user?.hideBillboards?.includes(billboard?._id)
  );
  const [isHovered, setIsHovered] = useState(false);
  const [similarBillboards, setSimilarBillboards] = useState([])
  const [isOpenSimilarBillboardModel, setIsOpenSimilarBillboardModel] = useState(false)


  const shareLoc = () => {
    navigator.clipboard.writeText(
      `${process.env.NEXT_PUBLIC_FRONTED_URL}/search?billboardId=${billboard?._id}`
    );
    toast.success("Location Copied Successfully");
  };

  const LikeBillboards = async () => {
    if (!user) {
      useModal("login");
      toast.error("Please login to like this billboard");
      return;
    }
    try {
      likeBillboard(billboard?._id);
      toast.success(
        isLiked
          ? "Billboard Unliked successfully"
          : "Billboard liked successfully"
      );
      await setIsLiked(!isLiked);
    } catch (err) {
      toast.error("Error liking billboard");
    }
  };

  const hideBillboard = async () => {
    if (!user) {
      useModal("login");
      toast.error("Please login to like this billboard");
      return;
    }
    try {
      const newHideState = !isHiddenByUser;
      setIsHiddenByUser(newHideState)
      let res = await ApiService.post(`/api/billboards/billboardVisibility/${billboard?._id}`)
      if (res?.success) {
        setIsHiddenByUser(newHideState);
        const isHidden = res?.isHide ? "Billboard added in Hidden List" : "Billboard removed from Hidden List"
        toast.success(isHidden);
        router.refresh()
      }
    } catch (err) {
      toast.error("Error Hiding billboard");
    }
  };

  const handleSimilarBillboards = async () => {
    if (!user) {
      useModal("login");
      toast.error("Please login to like this billboard");
      return;
    }
    try {
      const res = await ApiService.get(`/api/billboards/${billboard?._id}/similar`);
      if (res?.success) {
        setSimilarBillboards(res?.data)
        setIsOpenSimilarBillboardModel(true)
      } else {
        toast?.error(res?.message)
        setIsOpenSimilarBillboardModel(false)
      }
    } catch (error) {
      console?.log(error)
      setIsOpenSimilarBillboardModel(false)
    }
  }

  let images = [
    `https://maps.googleapis.com/maps/api/streetview?size=300x150&location=${30.484390764806143},${-97.665260644458}&key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY}`,
    `https://maps.googleapis.com/maps/api/streetview?size=300x150&location=${30.484390764806143},${-97.665260644458}&key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY}`,
    `https://maps.googleapis.com/maps/api/streetview?size=300x150&location=${30.484390764806143},${-97.665260644458}&key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY}`,
    `https://maps.googleapis.com/maps/api/streetview?size=300x150&location=${30.484390764806143},${-97.665260644458}&key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY}`,
    `https://maps.googleapis.com/maps/api/streetview?size=300x150&location=${30.484390764806143},${-97.665260644458}&key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY}`,
    `https://maps.googleapis.com/maps/api/streetview?size=300x150&location=${30.484390764806143},${-97.665260644458}&key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY}`,
  ]


  const ellipsisOptions = [
    {
      title: 'Hide',
      icon: <MdHideSource size={20} />,
      fn: async () => await hideBillboard(),
    },
    {
      title: 'Share',
      icon: <Share2 size={20} />,
      fn: () => shareLoc(),
    },
    {
      title: 'See similar billboards',
      icon: <BsUiRadiosGrid size={20} />,
      fn: async () => await handleSimilarBillboards(),
    },
    {
      title: 'Compare',
      icon: <GrCompare size={20} />,
      fn: () => setIsCompare(true),
    },
  ]

  const handleMain = () => {
    if (isCompare) {
      setSelectedBillboardsForComparison((prev) => {
        const isAlreadySelected = prev.some((b) => b._id === billboard._id);

        if (isAlreadySelected) {
          // Deselect
          return prev.filter((b) => b._id !== billboard._id);
        }

        if (prev.length >= 5) {
          toast.error("You cannot select more than 5 billboards");
          return prev; // Do not add the 6th
        }
        // Select
        return [...prev, billboard];
      });

    }
    if (billboard && handleSidebarClick && !isCompare) {
      handleSidebarClick(billboard)
    }
  }

  return (
    <>
      <div key={billboard?._id}
        className={`cursor-pointer bg-[#f5f5f5] rounded-[8px] !overflow-hidden w-[340px] h-max flex flex-col gap-[2px] shadow-md `}
        onClick={() => handleMain()}
      >
        <div
          className='w-[340px] h-[180px] relative rounded-[8px_8px_0px_0px] !overflow-hidden'
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <>
            {billboard?.images?.length == 0 ? <Image src={`https://maps.googleapis.com/maps/api/streetview?size=340x180&location=${billboard?.location?.coordinates[1]},${billboard?.location?.coordinates[0]}&key=${GOOGLE_MAPS_KEY}`} alt={billboard?.title} width={340} height={180} className="w-[340px] h-[180px] object-cover object-center" />
              : <>
                <Swiper
                  spaceBetween={30}
                  className="w-[340px]"
                  modules={[Navigation, Pagination]}
                  loop={true}
                  pagination={{
                    clickable: true,
                    dynamicBullets: true,
                  }}
                  navigation={{
                    nextEl: `.search-single-box-next-image-btn-${billboard?._id}`,
                    prevEl: `.search-single-box-prev-image-btn-${billboard?._id}`,
                  }}
                  slidesPerView={1}
                >
                  {billboard?.images?.map((item, index) => (
                    <SwiperSlide key={item?._id || `image-${index + 1}`}>
                      <Image src={item?.url} alt={item?.name || `image-${index + 1}`} width={340} height={180} className="w-[340px] h-[180px] object-cover object-center" />
                    </SwiperSlide>
                  ))}
                </Swiper>
                <button type="button" onClick={(e) => e.stopPropagation()} className={`${isHovered ? "!flex" : "!hidden"} duration-200 transition-all section-slider-nav left-[15px] size-[25px] flex-center text-white shadow-1 sm:d-none search-single-box-prev-image-btn-${billboard?._id}`}>
                  <MdArrowBackIos size={25} />
                </button>
                <button type="button" onClick={(e) => e.stopPropagation()} className={`${isHovered ? "!flex" : "!hidden"} duration-200 transition-all section-slider-nav right-[10px] size-[25px] flex-center text-white shadow-1 sm:d-none search-single-box-next-image-btn-${billboard?._id}`}>
                  <MdArrowForwardIos size={25} />
                </button>
              </>
            }
            <div className="absolute z-10 top-2 left-2 w-max py-[3px] px-[10px] bg-[#0a0a1499] rounded-[20px] text-white text-[12px] leading-[16px] font-bold">{getDaysSince(billboard?.createdAt) <= 1 ? getDaysSince(billboard?.createdAt) + ' day' : getDaysSince(billboard?.createdAt) + ' days'} on Boardzie</div>
            {!isCompare ? <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                LikeBillboards();
              }}
              className={`${isLiked ? "bg-red-100" : "bg-gray-100"
                } p-1.5 rounded-full overflow-hidden w-fit h-fit absolute top-2 right-2 z-10`}
            >
              {!isLiked && <Heart size={16} className={`text-black`} />}
              {isLiked && <FaHeart size={16} className={`text-red-500`} />}
            </button> :
              <button
                type="button"
                className={`p-1.5 rounded-full overflow-hidden w-fit h-fit absolute top-2 right-2 z-10`}
              >
                {selectedBillboardsForComparison.some((b) => b._id === billboard._id) ? (
                  <div className="size-[20px] flex-center rounded-[5px] bg-blue-600 overflow-hidden">
                    <FaCheck size={16} className="text-white" />
                  </div>
                ) : (
                  <div className="size-[20px] flex-center rounded-[5px] bg-white border overflow-hidden">
                  </div>
                )}
              </button>}
          </>
        </div>
        <div className='p-[10px] flex flex-col gap-[5px] mb-2'>
          <div className="flex items-center justify-between gap-[10px]">
            <div className="text-[20px] left-[30px] font-bold text-black">${billboard?.price}</div>
            {!isSimilarBillboardBox && !isCompare && <EllipsisOptions
              options={ellipsisOptions}
              triggerComponent={<div className="text-blue-500" ><IoEllipsisHorizontalOutline size={30} /></div>} />}
          </div>
          <div className="text-[14px] left-[20px] flex items-center gap-[4px]">
            {(billboard?.size?.width && billboard?.size?.height) ? <span>{billboard?.size?.width * billboard?.size?.height} sqft - </span> : ''}
            <span>{billboard?.listingType[0] == "Rent" ? "Billboard For Rent" : "Billboard For Sale"}</span>
          </div>
          <div className="text-[14px] left-[20px]">{billboard?.location?.address ?? `${billboard?.location?.city}, ${billboard?.location?.state}, ${billboard?.location?.country}`}</div>
          {isSimilarBillboardBox && <div className="text-[14px] left-[20px] font-medium">{billboard?.status}</div>}
        </div>
      </div>
      {isOpenSimilarBillboardModel && <SimilarBillboardsModel similarBillboards={similarBillboards} selectedBillboard={billboard} isOpen={isOpenSimilarBillboardModel} setIsOpen={setIsOpenSimilarBillboardModel} handleSidebarClick={handleSidebarClick} />}
    </>
  );
}

const EllipsisOptions = ({
  triggerComponent,
  options
}) => {

  return (
    <DropdownMenu>
      <DropdownMenuTrigger onClick={(e) => e.stopPropagation()}>{triggerComponent}</DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-[220px]" onClick={(e) => e.stopPropagation()} >
        {options?.map((opt, idx) => (
          <DropdownMenuItem key={`${idx + 1}-${opt?.title}`} className="px-[12px] py-[10px] cursor-pointer flex items-center gap-[15px]" onClick={opt?.fn}>
            <div className="">{opt?.icon}</div>
            <div className="text-[16px] leading-[24px]">{opt?.title}</div>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}