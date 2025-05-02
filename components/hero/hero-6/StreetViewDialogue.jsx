import React, { useEffect, useRef, useState } from "react";
import { Dialog, DialogTrigger, DialogContent } from "@/components/ui/dialog";
import Button from "@/components/ui/Button";
import DialogHeader from "./StreetViewModal/Header";
import toast from "react-hot-toast";
import { useAuth } from "../../context/AuthContext";
import { useMainContext } from "../../context/MainContext";
import { useBillboardHook } from "@/components/context/BillboardContext";
import DynamicImageGrid from "./DynamicImageGrid"
import ApiService from "@/lib/Service";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { MdKeyboardArrowDown } from "react-icons/md";
import { formatDate, formatTime } from "@/lib/utils";
import { getDaysSince, parseDimensionPart } from "@/utils";
import DemographicSection from "./DemographicSection"
import CustomTooltip from "@/components/ui/Tooltip/CustomTooltip";
import { IoIosHelpCircleOutline } from "react-icons/io";

export default function StreetViewDialogue({
  isDialogOpen,
  setIsDialogOpen,
  selectedBillboard,
}) {
  const streetViewRef = useRef(null);
  const { likeBillboard } = useBillboardHook();
  const { user } = useAuth();
  const router = useRouter()
  const { useModal } = useMainContext();
  const [isLiked, setIsLiked] = useState(
    user?.likedBillboards?.includes(selectedBillboard?._id)
  );
  const [isHiddenByUser, setIsHiddenByUser] = useState(
    user?.hideBillboards?.includes(selectedBillboard?._id)
  );
  useEffect(() => {
    // console.log("User is ", user);
    if (isDialogOpen && selectedBillboard) {
      const streetViewCoordinates = {
        lat: selectedBillboard.location.coordinates[1],
        lng: selectedBillboard.location.coordinates[0],
      };

      const streetViewService = new google.maps.StreetViewService();
      streetViewService.getPanorama(
        { location: streetViewCoordinates, radius: 50 },
        (data, status) => {
          // console.log("Street View Status:", status);
          if (status === google.maps.StreetViewStatus.OK) {
            // console.log("Street View Data:", data);
            streetViewRef.current = new google.maps.StreetViewPanorama(
              document.getElementById("street-view"),
              {
                position: streetViewCoordinates,
                pov: { heading: 0, pitch: 0 },
                zoom: 1,
              }
            );
          } else {
            console.error("Street View not available for this location.");
          }
        }
      );
    }
  }, [isDialogOpen, selectedBillboard]);

  const shareLoc = () => {
    navigator.clipboard.writeText(
      `${process.env.NEXT_PUBLIC_FRONTEND_URL}/search?billboardId=${selectedBillboard._id}`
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
      likeBillboard(selectedBillboard?._id);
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
      toast.error("Please login to continue!");
      return;
    }
    try {
      const newHideState = !isHiddenByUser;
      setIsHiddenByUser(newHideState)
      let res = await ApiService.post(`/api/billboards/billboardVisibility/${selectedBillboard?._id}`)
      if (res?.success) {
        setIsHiddenByUser(newHideState);
        const isHidden = res?.isHide ? "Billboard added in Hidden List" : "Billboard removed from Hidden List"
        toast.success(isHidden);
        router.refresh()
      }
    } catch (err) {
      toast.error("Error liking billboard");
    }
  };

  useEffect(() => {
    if (user && selectedBillboard) {
      setIsLiked(user?.likedBillboards?.includes(selectedBillboard._id));
      setIsHiddenByUser(
        !!user?.hideBillboards?.includes(selectedBillboard?._id)
      );
    }
  }, [user, selectedBillboard]);


  useEffect(() => {
    // Prevent multiple views from same session
    const viewed = sessionStorage.getItem(`viewed_${selectedBillboard?._id}`);
    if (viewed) return;

    const recordView = async () => {
      try {
        const res = await ApiService.post(`/api/billboards/${selectedBillboard?._id}/view`);
        if (res?.success) {
          sessionStorage.setItem(`viewed_${selectedBillboard?._id}`, "true");
        }
      } catch (error) {
        console.error("Failed to record view:", error);
      }
    };

    if (selectedBillboard?._id) recordView();
  }, [selectedBillboard?._id, user]);

  const handleConverstationWithOwner = async (ownerId) => {
    if (!user) {
      useModal("login");
      toast.error("Please login to continue!");
      return;
    }
    try {
      if (!ownerId) {
        toast.error("Conversation is disable right now!")
      } else {
        let url = `/api/conversation/create`
        let payload = {
          user1: user?._id,
          user2: ownerId
        }
        let res = await ApiService.post(url, payload)
        if (res?.success) {
          console.log(res)
          router.push(`/dashboard/inbox?convId=${res?.data?._id}&ownerId=${ownerId}`)
        } else {
          toast.error("Internal Server Error")
        }
      }
      toast.success
    } catch (err) {
      toast.error("Internal Server Error");
    }
  }

  let width
  let height
  if (selectedBillboard?.size) {
    width = parseDimensionPart(selectedBillboard?.size?.width);
    height = parseDimensionPart(selectedBillboard?.size?.height);
  }
  let boardZieEstimates = [
    `${(width && height) ? (width * height)?.toFixed(0) : 0} sqft`,
    `${selectedBillboard?.mediaType}`,
    'High Traffic Area'
  ]

  return (
    <>
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent hideCloseButton={true} className="!p-0 w-[90vw] max-w-[1800px] !rounded-none h-screen overflow-y-auto max-lg:w-[100vw]">
          <DialogHeader
            onClose={() => {
              setIsDialogOpen(false);
            }}
            likeLoc={LikeBillboards}
            shareLoc={shareLoc}
            isLiked={isLiked}
            hideBillboard={hideBillboard}
            isHiddenByUser={isHiddenByUser}
          />

          <div className="w-full relative p-6 pt-2.5 max-miniMobile:p-3">
            <div className="w-[inherit]">
              <div id="street-view" className="w-full h-[400px] bg-gray-200 max-md:h-[300px] mb-[30px]"></div>
              <DynamicImageGrid images={selectedBillboard?.images?.map((img) => img?.url)} status={selectedBillboard?.uploadedBy == "Admin" ? "Unknown" : selectedBillboard?.status} />
              <div className="text-black mt-[20px]">
                <div className="">
                  <div className="flex flex-col gap-[30px]">
                    <div className="flex items-start justify-between gap-[30px] max-lg:flex-col">
                      <div className="flex flex-col gap-[20px] w-[calc(100%-330px)] max-lg:w-full">
                        <div className="flex items-center gap-[20px] justify-between w-full max-xl:flex-col max-xl:!items-start max-xl:gap-[15px]">
                          <div className="flex flex-col gap-[4px]">
                            <div className="text-[14px] leading-[20px] py-[4px] border-b border-dashed border-gray-600 text-gray-600 w-max flex items-center gap-[3px]">{selectedBillboard?.mediaType?.map((media) => (
                              <div>{media}</div>
                            ))}</div>
                            <div className="text-[32px] leading-[42px] font-semibold flex items-center gap-[15px] max-mobile:text-[26px] max-mobile:leading-[34px]">
                              <span>{selectedBillboard?.price > 0 ? `$${selectedBillboard?.price}${selectedBillboard?.listingType == "Rent" ? "/month" : ""}${selectedBillboard?.uploadedBy == "Admin" ? " est." : ""}` : "Call for Price"}</span>
                              {(selectedBillboard?.price == 0 || selectedBillboard?.uploadedBy == "Admin") && <span>
                                <CustomTooltip triggerComponent={<IoIosHelpCircleOutline className='!text-[18px] text-blue-500' />}
                                  tooltipNote={selectedBillboard?.price == 0 ? "Price varies — contact the owner for details" : selectedBillboard?.uploadedBy == "Admin" && "It is our estimated price not a fix price!"} className='max-w-[200px] py-[6px]' />
                              </span>}
                            </div>
                            <div className="text-[20px] leading-[28px] font-semibold text-gray-600">{selectedBillboard?.location?.address}</div>
                          </div>
                          <div className="flex items-center gap-[20px] max-xl:gap-[50px]">
                            {(selectedBillboard?.size?.width && selectedBillboard?.size?.height) ? <div className="flex flex-col items-center justify-center gap-[2px]">
                              <div className="text-[20px] leading-[28px] font-semibold">
                                {selectedBillboard?.size?.width} x {selectedBillboard?.size?.height}

                              </div>
                              <div className="text-[18px] leading-[24px] font-semibold text-gray-600">Dimensions</div>
                            </div> : ''}
                          </div>
                        </div>
                        <div className="flex flex-col gap-[15px]">
                          <div className="w-max bg-blue-200 px-[15px] py-[5px] text-black text-[20px] leading-[28px] font-bold rounded-[8px]">About Boardzie estimates</div>
                          <div className="grid grid-cols-3 gap-[5px] max-md:grid-cols-2 max-sm:grid-cols-1">
                            {boardZieEstimates?.map((point, index) => (
                              <div className="py-[20px] px-[20px] flex items-center justify-center bg-[#f2f2f2] rounded-[6px] font-bold text-center"
                                key={`boardzie-estimated-point-${index + 1}`}>
                                {point}
                              </div>
                            ))}
                          </div>
                        </div>
                        <div className="border w-full my-[15px]" />
                      </div>
                      <div className="w-[300px] shrink-0 flex flex-col gap-[20px] relative">
                        {user?.role !== "admin" && selectedBillboard?.uploadedBy == "Admin" && <div onClick={() => selectedBillboard?.owner?._id && handleConverstationWithOwner(selectedBillboard?.owner?._id)} className="border-2 rounded-[8px] p-[10px] cursor-pointer w-full">
                          <div className="rounded-[8px] h-[100px] text-[30px] leading-[40px] font-bold text-white bg-blue-800 hover:bg-blue-900 duration-200 transition-colors flex items-center justify-center">Contact Boardzie</div>
                        </div>}
                        {selectedBillboard?.uploadedBy == "User" && <div onClick={() => selectedBillboard?.owner?._id && handleConverstationWithOwner(selectedBillboard?.owner?._id)} className="border-2 rounded-[8px] p-[10px] cursor-pointer flex flex-col gap-[10px] items-center justify-center w-full">
                          {selectedBillboard?.owner?.userAvatar && <div className="border-[6px] border-gray-500 rounded-full w-[160px] h-[160px] relative shrink-0">
                            <Image src={selectedBillboard?.owner?.userAvatar} alt="user logo" width={150} height={150} className="w-[150px] h-[150px] object-cover object-center" />
                          </div>}
                          <div className="w-full rounded-[8px] p-[14px] px-[20px] text-[20px] leading-[28px] font-bold text-white bg-blue-800 hover:bg-blue-900 duration-200 transition-colors flex items-center justify-center">Chat now with {selectedBillboard?.owner?.name}</div>
                        </div>}
                      </div>
                    </div>
                    <div className="flex flex-col gap-[5px]">
                      <div className="text-[35px] leading-[45px] font-black text-black">About this sign</div>
                      {/* <div className="w-max py-[5px] px-[14px] flex items-center justify-center bg-[#f2f2f2] rounded-[6px] font-bold text-center uppercase text-gray-700">Panoramic Ocean Views</div> */}
                      <div className="">
                        {/* {selectedBillboard?.description} */}
                        <DescriptionExpand
                          selectedBillboard={selectedBillboard}
                          roadWay={selectedBillboard?.location?.roadwa}
                          text={selectedBillboard?.description}
                        />
                      </div>
                    </div>
                    <div className="text-[18px] leading-[26px] text-black flex items-center gap-[14px] max-miniMobile:flex-col max-miniMobile:!items-start">
                      <div className="flex items-center gap-[5px]">
                        <span className="font-medium">{getDaysSince(selectedBillboard?.createdAt)}</span>
                        <span className="text-gray-600">on</span>
                        <span className="font-medium">Boardzie</span>
                      </div>
                      <div className="flex items-center gap-[5px]">
                        <span className="">{selectedBillboard?.viewsCount ?? 0}</span>
                        <span className="font-medium border-b border-dashed text-gray-600 border-gray-600">views</span>
                      </div>
                      <div className="text-gray-600 max-miniMobile:!hidden">|</div>
                      <div className="flex items-center gap-[5px]">
                        <span className="">{selectedBillboard?.likeCount}</span>
                        <span className="font-medium border-b border-dashed text-gray-600 border-gray-600">saves</span>
                      </div>
                    </div>
                    <div className="text-[16px] leading-[22px] text-gray-600">
                      <div>Boardzie last checked: {getDaysSince(selectedBillboard?.owner?.lastSeen)} ago</div>
                      <div>Listing updated: {formatDate(selectedBillboard?.updatedAt)} at {formatTime(selectedBillboard?.updatedAt)}</div>
                      <div className="mt-[6px] flex items-center gap-[3px]">
                        <div>Listed by:</div>
                        <div>{selectedBillboard?.uploadedBy == "Admin" ? "Boardzie" : selectedBillboard?.owner?.name}{selectedBillboard?.owner?.companyName ? " | " + selectedBillboard?.owner?.companyName : ""}</div>
                        <div></div>
                      </div>
                    </div>
                    <div className="border w-full my-[15px]" />
                    {selectedBillboard?.areaStats && <div className="flex flex-col gap-[20px]">
                      <div className="text-[30px] leading-[40px] font-black text-black">Getting around</div>
                      <div>
                        <DemographicSection areaStats={selectedBillboard?.areaStats} />
                      </div>
                    </div>}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

const DescriptionExpand = ({ text, maxLength = 500, selectedBillboard, roadWay }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleExpansion = () => {
    setIsExpanded(!isExpanded);
  };

  if (text?.length > 0) {
    return (
      <div className="flex flex-col gap-[10px]">
        <div className="px-[20px] py-[15px] text-[16px] leading-[24px] font-semibold">{isExpanded ? text : text.length > maxLength ? text.slice(0, maxLength) + "..." : text}</div>
        {text.length > maxLength && (
          <button onClick={toggleExpansion} className="text-blue-800 hover:underline cursor-pointer w-max flex items-center gap-[3px]">
            <div><MdKeyboardArrowDown size={35} className={`${isExpanded ? "-rotate-180" : "rotate-0"} duration-200 transition-all`} /></div>
            <div className="text-[20px] font-semibold">{isExpanded ? "Show less" : "Show more"}</div>
          </button>
        )}
      </div>
    );
  } else {
    return (
      <div className="px-[20px] py-[15px] text-[16px] leading-[24px] font-semibold">
        This is a {selectedBillboard?.size?.width}x{selectedBillboard?.size?.height}sqft {selectedBillboard?.mediaType} billboard located on {roadWay} in {selectedBillboard?.location?.city}, {selectedBillboard?.location?.state}. Because this location comes from a public data source, that's all we know about this sign for now. Contact us today and our team will be able to assist you further.
      </div>
    )
  }
};